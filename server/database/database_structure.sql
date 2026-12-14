CREATE TABLE IF NOT EXISTS "users" (
    id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,

    username TEXT NOT NULL,
    nickname TEXT DEFAULT "",
    password_hash TEXT NOT NULL,
    password_salt TEXT NOT NULL,

    join_date TIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS "events" (
    id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,

    title TEXT NOT NULL,
    description TEXT DEFAULT "",

    date_range_start TIME NOT NULL, -- Participants can select dates in this range
    date_range_end TIME NOT NULL,

    expires_at TIME -- Voting stops for this event at this time, if NULL no time limit was set
);

-- Available dates for a user for a specific event
CREATE TABLE IF NOT EXISTS "dates" (
    id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,

    user_id INTEGER NOT NULL,
    event_id INTEGER NOT NULL,

    date TIME NOT NULL,

    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (event_id) REFERENCES events(id)
);


--
-- Connector tables
--

-- Which user has access to this event, and in which qualification
CREATE TABLE IF NOT EXISTS "user_to_event" (
    id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,

    user_id INTEGER NOT NULL,
    event_id INTEGER NOT NULL,

    role TEXT NOT NULL, -- Administrator, viewer, guest, etc.

    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (event_id) REFERENCES events(id)
);

-- Which users are friends with each other
CREATE TABLE IF NOT EXISTS "friends" (
    id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,

    user_id_a INTEGER NOT NULL,
    user_id_b INTEGER NOT NULL,

    FOREIGN KEY (user_id_a) REFERENCES users(id),
    FOREIGN KEY (user_id_b) REFERENCES users(id)
);

-- URLs for public events
CREATE TABLE IF NOT EXISTS "event_urls" (
    id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,

    event_id INTEGER NOT NULL,

    event_url TEXT NOT NULL,

    FOREIGN KEY (event_id) REFERENCES events(id)
);
