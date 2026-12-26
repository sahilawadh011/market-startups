CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'founder' CHECK (role IN ('founder','mentor','admin')),
  city TEXT,
  industry TEXT
);
CREATE TABLE ideas (
  id SERIAL PRIMARY KEY,
  founder_id INT NOT NULL REFERENCES users(id),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  industry TEXT,
  target_customer TEXT,
  city TEXT,
  stage TEXT,
  ai_analysis JSONB
);
CREATE TABLE surveys (
  id SERIAL PRIMARY KEY,
  idea_id INT NOT NULL REFERENCES ideas(id),
  slug TEXT UNIQUE NOT NULL,
  questions JSONB NOT NULL
);
CREATE TABLE responses (
  id SERIAL PRIMARY KEY,
  survey_id INT NOT NULL REFERENCES surveys(id),
  answers JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE connections (
  id SERIAL PRIMARY KEY,
  from_user INT NOT NULL REFERENCES users(id),
  to_user INT NOT NULL REFERENCES users(id),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','accepted','declined')),
  UNIQUE (from_user, to_user)
);
CREATE TABLE posts (
  id SERIAL PRIMARY KEY,
  author_id INT NOT NULL REFERENCES users(id),
  body TEXT NOT NULL,
  industry TEXT,
  city TEXT,
  hidden BOOLEAN NOT NULL DEFAULT false
);
CREATE TABLE comments (
  id SERIAL PRIMARY KEY,
  idea_id INT NOT NULL REFERENCES ideas(id),
  author_id INT NOT NULL REFERENCES users(id),
  body TEXT NOT NULL
);
