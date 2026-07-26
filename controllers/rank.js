import conn_pool from '../db/db.js';
import { rate_players } from './elo.js';


// get the matchup images
export async function get_matchup_images() {
    const connection = await conn_pool.getConnection();

    try {
        const query = 'SELECT id, image_url, elo_rating FROM cars ORDER BY RAND() LIMIT 2';
        const [rows] = await connection.execute(query);

        if (rows.length < 2) {
            const error = new Error("Need atleast 2 cars to vote");
            error.statusCode = 400;
            throw error;
        }

        return {
            carA: rows[0],
            carB: rows[1]
        };

    } catch (err) {
        throw err;
    } finally {
        connection.release();
    }
}

// vote for the favourite car of your choice
export async function vote({ winner_id, loser_id }) {
    if (!winner_id || !loser_id) {
        const error = new Error("Missing inputs");
        error.statusCode = 400;
        throw error;
    }

    const connection = await conn_pool.getConnection();
    try {
        await connection.beginTransaction();

        const cars_query = 'SELECT id, elo_rating FROM cars WHERE id IN (?, ?)';
        const [cars] = await connection.execute(cars_query, [winner_id, loser_id]);

        const winner = cars.find(c => c.id === Number(winner_id));
        const loser = cars.find(c => c.id === Number(loser_id));

        const result = rate_players(winner.elo_rating, loser.elo_rating, 1);
        const newWinnerElo = result.new_rate_a;
        const newLoserElo = result.new_rate_b;

        const winner_query = 'UPDATE cars SET elo_rating = ?, wins = wins + 1 WHERE id = ?';
        await connection.execute(winner_query, [newWinnerElo, winner_id]);

        const loser_query = 'UPDATE cars SET elo_rating = ?, losses = losses + 1 WHERE id = ?';
        await connection.execute(loser_query, [newLoserElo, loser_id]);

        const update_vote_log_query = `INSERT INTO votes (winner_id, loser_id, winner_elo_before, loser_elo_before, winner_elo_after, loser_elo_after) VALUES(?, ?, ?, ?, ?, ?)`;
        await connection.execute(update_vote_log_query, [winner_id, loser_id, winner.elo_rating, loser.elo_rating, newWinnerElo, newLoserElo]);

        // if everything goes well
        await connection.commit();
    } catch (err) {
        await connection.rollback();
        throw err;
    } finally {
        connection.release();
    }
}
