const k_factor = 32;

// elo rating
export function rate_players(rate_a, rate_b, actual_a) {
    // expected score
    const expected_a = 1 / (1 + 10 ** ((rate_b - rate_a) / 400));
    const expected_b = 1 - expected_a;

    const actual_b = 1 - actual_a;

    const new_rate_a = Math.round(rate_a + k_factor ** (actual_a - expected_a));
    const new_rate_b = Math.round(rate_b + k_factor ** (actual_b - expected_b));

    return { new_rate_a, new_rate_b };
}
