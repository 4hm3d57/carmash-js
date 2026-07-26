import conn_pool from '../db/db.js';


// add car metadata
export async function add_car({ car_name, image_url }) {
    if (!car_name || !image_url) {
        const err = new Error("Missing fields");
        err.statusCode = 400;
        throw err;
    }

    const connection = await conn_pool.getConnection();
    try {
        await connection.beginTransaction();

        const query = 'INSERT INTO cars(car_name, image_url, created_at) VALUES(?, ?, NOW())';
        const [res] = await connection.execute(query, [car_name, image_url]);

        // TODO: what's happening here
        connection.commit();

    } catch (err) {
        await connection.rollback();
        throw err;
    } finally {
        connection.release();
    }
}

export async function get_cars() {
    const connection = await conn_pool.getConnection();

    try {
        const query = 'SELECT id car_name, image_url, elo_rating, wins, losses FROM cars ORDER BY elo_rating DESC';
        const [cars] = await connection.execute(query);
        return cars;
    } catch (err) {
        throw err;
    } finally {
        connection.release();
    }
}
