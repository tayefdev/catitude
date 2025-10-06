-- Add demo products with example images
INSERT INTO public.products (title, price, description, images, in_stock, trending, featured, sold_units) VALUES
('Premium Cat Food - Chicken & Rice', 899, 'High-quality dry cat food with real chicken and rice. Perfect for adult cats with sensitive stomachs.', 
 '["https://res.cloudinary.com/driuvo77j/image/upload/v1758750000/cat-food-1.jpg", "https://res.cloudinary.com/driuvo77j/image/upload/v1758750000/cat-food-2.jpg"]', 
 true, true, true, 145),

('Interactive Cat Toy Ball', 299, 'Motion-activated ball that keeps your cat entertained for hours. Battery-powered with LED lights.', 
 '["https://res.cloudinary.com/driuvo77j/image/upload/v1758750000/cat-toy-1.jpg", "https://res.cloudinary.com/driuvo77j/image/upload/v1758750000/cat-toy-2.jpg"]', 
 true, true, false, 89),

('Cat Scratching Post Tower', 1299, 'Multi-level scratching post with sisal rope and cozy hideouts. Perfect for indoor cats.', 
 '["https://res.cloudinary.com/driuvo77j/image/upload/v1758750000/scratch-post-1.jpg", "https://res.cloudinary.com/driuvo77j/image/upload/v1758750000/scratch-post-2.jpg"]', 
 true, false, true, 67),

('Premium Cat Litter - Clumping', 549, 'Odor-control clumping litter made from natural clay. 10kg bag lasts up to 30 days.', 
 '["https://res.cloudinary.com/driuvo77j/image/upload/v1758750000/cat-litter-1.jpg", "https://res.cloudinary.com/driuvo77j/image/upload/v1758750000/cat-litter-2.jpg"]', 
 true, true, false, 234),

('Cozy Cat Bed - Memory Foam', 799, 'Ultra-soft memory foam cat bed with removable washable cover. Available in multiple colors.', 
 '["https://res.cloudinary.com/driuvo77j/image/upload/v1758750000/cat-bed-1.jpg", "https://res.cloudinary.com/driuvo77j/image/upload/v1758750000/cat-bed-2.jpg"]', 
 true, false, true, 123),

('Wet Cat Food Variety Pack', 459, 'Pack of 12 cans featuring salmon, chicken, and beef flavors. Grain-free and rich in protein.', 
 '["https://res.cloudinary.com/driuvo77j/image/upload/v1758750000/wet-food-1.jpg", "https://res.cloudinary.com/driuvo77j/image/upload/v1758750000/wet-food-2.jpg"]', 
 true, true, false, 198),

('Cat Collar with Bell - Adjustable', 199, 'Comfortable and safe breakaway collar with reflective strip and bell. Multiple colors available.', 
 '["https://res.cloudinary.com/driuvo77j/image/upload/v1758750000/cat-collar-1.jpg", "https://res.cloudinary.com/driuvo77j/image/upload/v1758750000/cat-collar-2.jpg"]', 
 true, false, false, 156),

('Cat Treats - Tuna Flavor', 179, 'Healthy and delicious tuna-flavored treats. Perfect for training and bonding with your cat.', 
 '["https://res.cloudinary.com/driuvo77j/image/upload/v1758750000/cat-treats-1.jpg", "https://res.cloudinary.com/driuvo77j/image/upload/v1758750000/cat-treats-2.jpg"]', 
 true, true, false, 267),

('Self-Cleaning Cat Litter Box', 2499, 'Automatic self-cleaning litter box with odor control and waste compartment. Easy maintenance.', 
 '["https://res.cloudinary.com/driuvo77j/image/upload/v1758750000/litter-box-1.jpg", "https://res.cloudinary.com/driuvo77j/image/upload/v1758750000/litter-box-2.jpg"]', 
 true, false, true, 45),

('Cat Grooming Kit - Complete Set', 699, 'Professional grooming kit with brush, nail clippers, and ear cleaner. Everything you need for cat care.', 
 '["https://res.cloudinary.com/driuvo77j/image/upload/v1758750000/grooming-kit-1.jpg", "https://res.cloudinary.com/driuvo77j/image/upload/v1758750000/grooming-kit-2.jpg"]', 
 true, true, false, 134),

('Cat Carrier - Travel Safe', 1199, 'Airline-approved hard-shell cat carrier with comfortable padding and ventilation windows.', 
 '["https://res.cloudinary.com/driuvo77j/image/upload/v1758750000/cat-carrier-1.jpg", "https://res.cloudinary.com/driuvo77j/image/upload/v1758750000/cat-carrier-2.jpg"]', 
 true, false, false, 78),

('Cat Water Fountain - Filtered', 999, 'Automatic water fountain with 3-stage filtration system. Encourages healthy hydration.', 
 '["https://res.cloudinary.com/driuvo77j/image/upload/v1758750000/water-fountain-1.jpg", "https://res.cloudinary.com/driuvo77j/image/upload/v1758750000/water-fountain-2.jpg"]', 
 true, true, true, 112);