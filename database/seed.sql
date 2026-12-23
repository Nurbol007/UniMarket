
BEGIN;

INSERT INTO users (name, email, password_hash, role)
VALUES (
    'UniMarket Demo',
    'demo@example.com',
    '!disabled-demo-account!',
    'user'
)
ON CONFLICT (email) DO NOTHING;

INSERT INTO products (
    user_id, title, description,
    price, category, condition
)
SELECT u.id, p.title, p.description,
       p.price, p.category, p.condition
FROM users u
CROSS JOIN (
    VALUES
    ('Casio FX-991ES', 'Scientific calculator', 5000, 'Education', 'used'),
    ('Calculus Book', 'Mathematics textbook', 3500, 'Books', 'used'),
    ('Lenovo ThinkPad T480', 'Laptop for programming', 95000, 'Electronics', 'used'),
    ('Apple AirPods 2', 'Wireless headphones', 25000, 'Electronics', 'used'),
    ('Student Backpack', 'Black university backpack', 8000, 'Accessories', 'new'),
    ('Engineering Drawing Kit', 'Drawing tools for students', 4500, 'Education', 'new'),
    ('Nike Hoodie', 'Black casual hoodie', 12000, 'Clothing', 'used'),
    ('Desk Lamp', 'LED study lamp', 6000, 'Dormitory', 'new'),
    ('Python Programming Book', 'Learn Python programming', 7000, 'Books', 'used'),
    ('Logitech Mouse', 'Wireless computer mouse', 5500, 'Electronics', 'new')
) AS p(title, description, price, category, condition)
WHERE u.email = 'demo@example.com'
AND NOT EXISTS (
    SELECT 1 FROM products existing
    WHERE existing.user_id = u.id
    AND existing.title = p.title
);

COMMIT;
