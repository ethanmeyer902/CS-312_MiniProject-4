INSERT INTO users (user_id, password, name) VALUES
('alice', 'alicepass', 'Alice Johnson'),
('brenda', 'brendapass', 'Brenda Lee'),
('charlie', 'charliepass', 'Charlie Kim');

INSERT INTO blogs (creator_name, creator_user_id, title, body, date_created) VALUES
('Alice Johnson','alice','Welcome to the Blog','First post seeded via SQL.','2025-10-01 09:00:00'),
('Alice Johnson','alice','Node + EJS','Server-rendered templates keep things simple.','2025-10-02 10:00:00'),
('Brenda Lee','brenda','Why SQL?','Persistence beats memory every time.','2025-10-03 11:00:00'),
('Charlie Kim','charlie','CRUD Thoughts','Create, Read, Update, Delete—done.','2025-10-04 12:00:00'),
('Brenda Lee','brenda','Styling Plan','Bootstrap + a bit of custom CSS.','2025-10-05 13:00:00');
