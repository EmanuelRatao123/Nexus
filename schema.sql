CREATE TABLE IF NOT EXISTS messages (id BIGSERIAL PRIMARY KEY, channel TEXT NOT NULL CHECK(channel IN ('geral','games','memes','tecnologia')), author TEXT NOT NULL CHECK(char_length(author) BETWEEN 1 AND 32), body TEXT NOT NULL CHECK(char_length(body) BETWEEN 1 AND 1000), created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE INDEX IF NOT EXISTS messages_channel_id ON messages(channel,id DESC);
