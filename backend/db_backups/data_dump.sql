--
-- PostgreSQL database dump
--

\restrict WY4Mh0Srbf19fQrOQNIyz4kZ7u1aJsD6A3DXAaOvPas2cxObGaJfhqJaYOGzAAr

-- Dumped from database version 18.1
-- Dumped by pg_dump version 18.1

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Data for Name: banners; Type: TABLE DATA; Schema: public; Owner: root
--

COPY public.banners (id, title, image_url, "position", display_order, action_type, action_target, is_active, start_at, end_at, created_at, updated_at) FROM stdin;
cd4e5510-50f9-432f-92e2-9b69abfcf49d	Mua càng nhiều giảm càng sâu	/uploads/banners/home-slide-1.jpg	home_main_slide	1	url	/collections/all	t	\N	\N	2026-02-04 14:09:35.182268+00	2026-02-04 14:09:35.182268+00
baaef6e8-31e8-4647-8647-6551b915c164	Bộ sưu tập Muji Mới	/uploads/banners/home-slide-2.jpg	home_main_slide	2	category	do-gia-dung-nha-cua	t	\N	\N	2026-02-04 14:09:35.182268+00	2026-02-04 14:09:35.182268+00
c04ad825-917a-4464-abaa-28321e42a272	IKEA Sale 50%	/uploads/banners/home-slide-3.jpg	home_main_slide	3	product	ikea-billy-bookcase	t	\N	\N	2026-02-04 14:09:35.182268+00	2026-02-04 14:09:35.182268+00
aeffdbd4-5ec6-4eee-b26b-5bd851da7721	Miễn phí vận chuyển	/uploads/banners/sidebar-1.jpg	sidebar_left	1	url	/pages/shipping-policy	t	\N	\N	2026-02-04 14:09:35.182268+00	2026-02-04 14:09:35.182268+00
\.


--
-- Data for Name: brands; Type: TABLE DATA; Schema: public; Owner: root
--

COPY public.brands (id, name, slug, logo_url, featured, is_active, created_at) FROM stdin;
8e885d31-8957-4f62-aaca-af9e0123ff27	Muji	muji	/uploads/brands/muji.png	t	t	2026-02-04 13:29:35.804168+00
533ce84a-6c90-4391-9163-177564c734fc	IKEA	ikea	/uploads/brands/ikea.png	t	t	2026-02-04 13:29:35.804168+00
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: root
--

COPY public.users (id, email, password_hash, full_name, phone_number, is_active, is_admin, created_at, updated_at, last_login_at) FROM stdin;
4baa64bc-a063-491a-ab70-f7e6fdac917b	admin@sieuthivina.com	$2b$10$3euPcmQFCiblsZeEu5s7p.9OVHszj5j.M1/.nIHdFj1w/C7.0y.26	Admin User	0901234567	t	t	2026-02-04 14:09:35.182268+00	2026-02-04 14:09:35.182268+00	\N
71a01def-0abe-4bce-a8d2-0508f02b27ef	nguyenvana@gmail.com	$2b$10$3euPcmQFCiblsZeEu5s7p.9OVHszj5j.M1/.nIHdFj1w/C7.0y.26	Nguyen Van A	0909888777	t	f	2026-02-04 14:09:35.182268+00	2026-02-04 14:09:35.182268+00	\N
a3f93a01-eb11-411a-a45c-4deb8aa1e140	lethib@gmail.com	$2b$10$3euPcmQFCiblsZeEu5s7p.9OVHszj5j.M1/.nIHdFj1w/C7.0y.26	Le Thi B	0909666555	t	f	2026-02-04 14:09:35.182268+00	2026-02-04 14:09:35.182268+00	\N
\.


--
-- Data for Name: carts; Type: TABLE DATA; Schema: public; Owner: root
--

COPY public.carts (id, user_id, session_id, expires_at, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: categories; Type: TABLE DATA; Schema: public; Owner: root
--

COPY public.categories (id, name, slug, icon_name, show_on_home, priority, is_active, created_at) FROM stdin;
5bf80f01-66dd-447d-8e33-56d9f76f1f52	Đồ gia dụng & Nhà cửa	do-gia-dung-nha-cua	home	t	1	t	2026-02-04 13:29:35.804168+00
\.


--
-- Data for Name: products; Type: TABLE DATA; Schema: public; Owner: root
--

COPY public.products (id, name, slug, sku, brand_id, category_id, price, original_price, description, short_description, weight_grams, sold_count, view_count, is_featured, is_new, is_active, meta_title, meta_description, created_at, updated_at, published_at) FROM stdin;
0d52c376-54e4-4984-916c-f64457e12857	Muji Aroma Diffuser (Large)	muji-aroma-diffuser-large	MUJI-AD-001	8e885d31-8957-4f62-aaca-af9e0123ff27	5bf80f01-66dd-447d-8e33-56d9f76f1f52	1500000.00	1800000.00	Máy khuếch tán tinh dầu siêu âm tạo ra sương mù thơm nhẹ nhàng, mang lại hương thơm dễ chịu cho không gian sống của bạn. Đèn LED tích hợp có thể sử dụng làm đèn ngủ.	Máy khuếch tán tinh dầu siêu âm với đèn LED.	500	0	0	t	f	t	\N	\N	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00	\N
691604fe-b13f-40b3-ad27-944d02da94cb	Muji Gel Ink Ballpoint Pen 0.5mm	muji-gel-ink-pen-05	MUJI-PEN-001	8e885d31-8957-4f62-aaca-af9e0123ff27	5bf80f01-66dd-447d-8e33-56d9f76f1f52	25000.00	30000.00	Bút bi mực gel viết êm, đều mực. Thiết kế vỏ trong suốt đơn giản đặc trưng của Muji. Ngòi 0.5mm phù hợp cho mọi nhu cầu viết lách.	Bút mực gel 0.5mm viết siêu êm.	10	0	0	f	f	t	\N	\N	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00	\N
babbd322-f37b-4952-b1f9-5c3e344b013e	Muji PP Storage Box Wide	muji-pp-storage-box-wide	MUJI-BOX-001	8e885d31-8957-4f62-aaca-af9e0123ff27	5bf80f01-66dd-447d-8e33-56d9f76f1f52	450000.00	500000.00	Hộp đựng đồ bằng nhựa Polypropylene bền bỉ, thiết kế module có thể xếp chồng lên nhau giúp tiết kiệm không gian.	Hộp nhựa lưu trữ đa năng.	800	0	0	f	t	t	\N	\N	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00	\N
6d4d50e3-9da2-4f67-83eb-14f736fbb428	Muji Sensitive Skin Toning Water	muji-toning-water	MUJI-SKIN-001	8e885d31-8957-4f62-aaca-af9e0123ff27	5bf80f01-66dd-447d-8e33-56d9f76f1f52	200000.00	250000.00	Nước hoa hồng dành cho da nhạy cảm, cấp ẩm dịu nhẹ, không chứa cồn và hương liệu.	Nước hoa hồng cấp ẩm cho da nhạy cảm.	200	0	0	t	f	t	\N	\N	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00	\N
ec4754b5-dbdb-4efa-a572-6255357c6fa2	Muji Neck Cushion	muji-neck-cushion	MUJI-CUSHION-001	8e885d31-8957-4f62-aaca-af9e0123ff27	5bf80f01-66dd-447d-8e33-56d9f76f1f52	350000.00	400000.00	Gối cổ hạt xốp êm ái, hỗ trợ cổ tối đa khi đi du lịch hoặc nghỉ ngơi văn phòng. Vỏ gối có thể tháo rời để giặt.	Gối cổ du lịch hạt xốp thoải mái.	300	0	0	t	t	t	\N	\N	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00	\N
cf1fa912-8eac-4c5f-ba9d-55374cd2afc9	Muji Organic Cotton T-Shirt	muji-cotton-tshirt	MUJI-SHIRT-001	8e885d31-8957-4f62-aaca-af9e0123ff27	5bf80f01-66dd-447d-8e33-56d9f76f1f52	199000.00	250000.00	Áo thun cơ bản làm từ cotton hữu cơ 100%, thoáng mát và thân thiện với môi trường.	Áo thun cotton hữu cơ thoáng mát.	150	0	0	f	f	t	\N	\N	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00	\N
e18934e4-17c1-443e-b2bb-61db669411bd	Muji Cleaning System - Flooring Mop	muji-flooring-mop	MUJI-MOP-001	8e885d31-8957-4f62-aaca-af9e0123ff27	5bf80f01-66dd-447d-8e33-56d9f76f1f52	300000.00	350000.00	Cây lau nhà linh hoạt, có thể thay thế đầu lau ướt hoặc khô. Thiết kế gọn nhẹ dễ dàng luồn lách.	Cây lau nhà đa năng thiết kế tối giản.	600	0	0	f	f	t	\N	\N	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00	\N
6bebcd40-eeae-4659-a7a6-e607ddab3649	Muji Oak Wood Table	muji-oak-table	MUJI-TABLE-001	8e885d31-8957-4f62-aaca-af9e0123ff27	5bf80f01-66dd-447d-8e33-56d9f76f1f52	5000000.00	5500000.00	Bàn ăn gỗ sồi tự nhiên chắc chắn, vân gỗ đẹp mắt. Kích thước 140x80cm phù hợp cho gia đình 4 người.	Bàn ăn gỗ sồi tự nhiên.	25000	0	0	f	t	t	\N	\N	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00	\N
0cf7f979-6c58-42b4-aa16-2a97d34e71e6	Muji Beads Sofa	muji-beads-sofa	MUJI-SOFA-001	8e885d31-8957-4f62-aaca-af9e0123ff27	5bf80f01-66dd-447d-8e33-56d9f76f1f52	3000000.00	3500000.00	Ghế lười hạt xốp nổi tiếng, ôm sát cơ thể mang lại cảm giác thư giãn tuyệt đối. Vỏ ghế có nhiều màu sắc để lựa chọn.	Ghế lười thư giãn hạt xốp.	5000	0	0	t	f	t	\N	\N	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00	\N
b1027636-85fc-4254-be83-6ce04a5f4ce2	Muji Calculator	muji-calculator	MUJI-CALC-001	8e885d31-8957-4f62-aaca-af9e0123ff27	5bf80f01-66dd-447d-8e33-56d9f76f1f52	150000.00	180000.00	Máy tính bỏ túi thiết kế trắng tối giản, phím bấm êm và màn hình hiển thị rõ ràng.	Máy tính bỏ túi thiết kế đơn giản.	100	0	0	f	f	t	\N	\N	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00	\N
b8d32127-2a79-4d0d-bd60-8379ed67885a	Muji Toothbrush Stand	muji-toothbrush-stand	MUJI-STAND-001	8e885d31-8957-4f62-aaca-af9e0123ff27	5bf80f01-66dd-447d-8e33-56d9f76f1f52	80000.00	90000.00	Đế cắm bàn chải bằng sứ, nhỏ gọn và vệ sinh. Dễ dàng làm sạch.	Đế cắm bàn chải bằng sứ.	50	0	0	f	f	t	\N	\N	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00	\N
34bb4139-df80-4369-b86a-da172c751c00	Muji Wall Mounted CD Player	muji-cd-player	MUJI-CD-001	8e885d31-8957-4f62-aaca-af9e0123ff27	5bf80f01-66dd-447d-8e33-56d9f76f1f52	2500000.00	2800000.00	Máy nghe nhạc CD treo tường biểu tượng của Muji. Kéo dây để bật/tắt. Thiết kế độc đáo như một chiếc quạt thông gió.	Máy CD treo tường phong cách.	1000	0	0	t	f	t	\N	\N	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00	\N
79c3e6c3-18a3-4ebc-b99a-0c3f35252656	Muji Portable Eyelash Curler	muji-eyelash-curler	MUJI-CURLER-001	8e885d31-8957-4f62-aaca-af9e0123ff27	5bf80f01-66dd-447d-8e33-56d9f76f1f52	120000.00	150000.00	Kẹp mi dạng trượt nhỏ gọn, dễ dàng mang theo trong túi trang điểm.	Kẹp bấm mi nhỏ gọn tiện lợi.	30	0	0	f	t	t	\N	\N	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00	\N
73b25467-42b2-47f4-bf0c-d151a3f3743e	Muji Cable Case	muji-cable-case	MUJI-CABLE-001	8e885d31-8957-4f62-aaca-af9e0123ff27	5bf80f01-66dd-447d-8e33-56d9f76f1f52	45000.00	50000.00	Hộp cuốn dây cáp thông minh, giúp bàn làm việc gọn gàng. Có thể dùng làm giá đỡ điện thoại.	Hộp cuốn dây cáp kiêm giá đỡ.	40	0	0	f	f	t	\N	\N	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00	\N
66d07b89-a3df-4efd-a9a6-84e9ed420fb5	Muji Notebook Set 5pcs	muji-notebook-set	MUJI-NOTE-001	8e885d31-8957-4f62-aaca-af9e0123ff27	5bf80f01-66dd-447d-8e33-56d9f76f1f52	80000.00	100000.00	Set 5 cuốn vở bìa màu đa dạng, giấy chất lượng cao không bị lem mực.	Set 5 vở ghi chép học sinh.	400	0	0	f	f	t	\N	\N	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00	\N
05501da3-73f0-4f65-a165-e80a074ea298	IKEA BILLY Bookcase	ikea-billy-bookcase	IKEA-BILLY-001	533ce84a-6c90-4391-9163-177564c734fc	5bf80f01-66dd-447d-8e33-56d9f76f1f52	1200000.00	1400000.00	Kệ sách BILLY là biểu tượng của IKEA. Thiết kế đơn giản, linh hoạt, phù hợp với mọi không gian. Các kệ có thể điều chỉnh độ cao.	Kệ sách trắng kinh điển.	15000	0	0	t	f	t	\N	\N	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00	\N
a9982a93-5b3f-423b-9710-744abb34ed6c	IKEA POÄNG Armchair	ikea-poang-armchair	IKEA-POANG-001	533ce84a-6c90-4391-9163-177564c734fc	5bf80f01-66dd-447d-8e33-56d9f76f1f52	1900000.00	2200000.00	Ghế thư giãn khung gỗ uốn cong tạo độ đàn hồi nhẹ nhàng. Đệm ghế êm ái, vỏ có thể tháo giặt.	Ghế thư giãn khung gỗ uốn cong.	8000	0	0	t	f	t	\N	\N	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00	\N
a727cde2-4ffa-4871-b69b-72084b2b0f30	IKEA KALLAX Shelf Unit	ikea-kallax-shelf	IKEA-KALLAX-001	533ce84a-6c90-4391-9163-177564c734fc	5bf80f01-66dd-447d-8e33-56d9f76f1f52	1500000.00	1700000.00	Kệ vuông đa năng, có thể đặt đứng hoặc nằm ngang. Phù hợp để đồ trang trí hoặc dùng hộp đựng DRÖNA.	Kệ vuông đa năng 4x2 ngăn.	12000	0	0	f	t	t	\N	\N	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00	\N
576554b0-da16-440c-bb7a-034e6a4cede3	IKEA MALM Chest of 2 Drawers	ikea-malm-chest	IKEA-MALM-001	533ce84a-6c90-4391-9163-177564c734fc	5bf80f01-66dd-447d-8e33-56d9f76f1f52	1000000.00	1200000.00	Tủ ngăn kéo nhỏ gọn, thiết kế hiện đại không tay nắm. Ngăn kéo trượt êm.	Tủ đầu giường 2 ngăn.	7000	0	0	f	f	t	\N	\N	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00	\N
d107ffe0-7088-440f-9591-76b18ebe7ccb	IKEA FÄRGRIK Mug	ikea-fargrik-mug	IKEA-MUG-001	533ce84a-6c90-4391-9163-177564c734fc	5bf80f01-66dd-447d-8e33-56d9f76f1f52	15000.00	20000.00	Cốc sứ thiết kế đơn giản, màu sắc trang nhã. Có thể xếp chồng.	Cốc sứ uống nước.	200	0	0	f	f	t	\N	\N	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00	\N
59bb82ad-e3f6-420e-82a0-162e1fc7603f	IKEA LACK Side Table	ikea-lack-table	IKEA-LACK-001	533ce84a-6c90-4391-9163-177564c734fc	5bf80f01-66dd-447d-8e33-56d9f76f1f52	250000.00	300000.00	Bàn trà nhỏ gọn, siêu nhẹ dễ di chuyển. Bề mặt dễ lau chùi.	Bàn trà vuông nhỏ tiện lợi.	3000	0	0	f	t	t	\N	\N	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00	\N
4a9c4f7e-0875-4a77-b8fa-6e39905f891a	IKEA FRAKTA Bag	ikea-frakta-bag	IKEA-FRAKTA-001	533ce84a-6c90-4391-9163-177564c734fc	5bf80f01-66dd-447d-8e33-56d9f76f1f52	15000.00	20000.00	Túi mua sắm màu xanh huyền thoại, siêu bền, sức chứa lớn 71L.	Túi mua sắm xanh siêu bền.	100	0	0	t	f	t	\N	\N	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00	\N
ddd3546c-da1a-4900-86d0-2fbdeb7dbc89	IKEA RASKOG Trolley	ikea-raskog-trolley	IKEA-RASKOG-001	533ce84a-6c90-4391-9163-177564c734fc	5bf80f01-66dd-447d-8e33-56d9f76f1f52	900000.00	1100000.00	Xe đẩy 3 tầng kim loại chắc chắn, có bánh xe di chuyển. Phù hợp cho nhà bếp hoặc phòng tắm.	Xe đẩy đa năng 3 tầng.	6000	0	0	t	t	t	\N	\N	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00	\N
36bca1f1-f732-47ca-a15b-be2ccdffa00e	IKEA FEJKA Artificial Plant	ikea-fejka-plant	IKEA-FEJKA-001	533ce84a-6c90-4391-9163-177564c734fc	5bf80f01-66dd-447d-8e33-56d9f76f1f52	150000.00	180000.00	Cây giả trang trí như thật, không cần chăm sóc tưới nước.	Cây giả trong chậu 9cm.	300	0	0	f	f	t	\N	\N	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00	\N
49e2fd10-b92a-4b77-a38c-7027236e6b76	IKEA HEMNES Shoe Cabinet	ikea-hemnes-shoe	IKEA-HEMNES-001	533ce84a-6c90-4391-9163-177564c734fc	5bf80f01-66dd-447d-8e33-56d9f76f1f52	2500000.00	3000000.00	Tủ giày thông minh giúp tiết kiệm diện tích sàn. Giữ giày dép gọn gàng và thoáng khí.	Tủ giày 4 ngăn trắng.	10000	0	0	f	f	t	\N	\N	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00	\N
1849f8c4-0096-4392-b919-df783a8dc289	IKEA DETOLF Glass Cabinet	ikea-detolf-cabinet	IKEA-DETOLF-001	533ce84a-6c90-4391-9163-177564c734fc	5bf80f01-66dd-447d-8e33-56d9f76f1f52	1800000.00	2000000.00	Tủ kính trưng bày, bảo vệ bộ sưu tập yêu thích của bạn khỏi bụi bẩn.	Tủ kính trưng bày 4 tầng.	15000	0	0	f	t	t	\N	\N	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00	\N
55f227f4-16f6-4f7f-83f3-e13f5cc60570	IKEA STRANDMON Wing Chair	ikea-strandmon-chair	IKEA-STRAND-001	533ce84a-6c90-4391-9163-177564c734fc	5bf80f01-66dd-447d-8e33-56d9f76f1f52	4500000.00	5000000.00	Ghế bành cổ điển với tựa lưng cao, mang lại cảm giác sang trọng và nâng đỡ tuyệt vời.	Ghế bành tựa cao cổ điển.	20000	0	0	t	f	t	\N	\N	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00	\N
9de00fc4-4f5e-410e-a14b-1983aa570e2c	IKEA ALEX Drawer Unit	ikea-alex-drawer	IKEA-ALEX-001	533ce84a-6c90-4391-9163-177564c734fc	5bf80f01-66dd-447d-8e33-56d9f76f1f52	1700000.00	2000000.00	Hộc tủ ngăn kéo được yêu thích bởi các game thủ và văn phòng. Ngăn kéo sâu, trượt êm.	Hộc tủ 5 ngăn kéo trắng.	11000	0	0	f	f	t	\N	\N	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00	\N
b6cf5735-6f90-4665-81ef-d061039c6270	IKEA RIBBA Frame	ikea-ribba-frame	IKEA-RIBBA-001	533ce84a-6c90-4391-9163-177564c734fc	5bf80f01-66dd-447d-8e33-56d9f76f1f52	100000.00	120000.00	Khung ảnh thiết kế sâu lòng độc đáo, có thể treo hoặc để bàn.	Khung ảnh 30x40cm đen.	500	0	0	f	f	t	\N	\N	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00	\N
0541bb08-77fd-4a34-8281-e76b368376c5	IKEA KIVIK Sofa	ikea-kivik-sofa	IKEA-KIVIK-001	533ce84a-6c90-4391-9163-177564c734fc	5bf80f01-66dd-447d-8e33-56d9f76f1f52	8000000.00	9000000.00	Sofa 3 chỗ ngồi rộng rãi, đệm memory foam êm ái. Tay vịn thấp có thể dùng làm gối.	Sofa 3 chỗ ngồi êm ái.	40000	0	0	t	t	t	\N	\N	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00	\N
\.


--
-- Data for Name: product_variants; Type: TABLE DATA; Schema: public; Owner: root
--

COPY public.product_variants (id, product_id, sku, color, size, capacity, price_override, stock_quantity, is_active, created_at, updated_at) FROM stdin;
7201816c-e381-4ac6-8b1e-bd4d5904cb27	691604fe-b13f-40b3-ad27-944d02da94cb	MUJI-PEN-001-BLK	Black	\N	\N	\N	100	t	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00
a0cb76e7-6001-4208-a645-fdbf3ddf5ffe	691604fe-b13f-40b3-ad27-944d02da94cb	MUJI-PEN-001-BLU	Blue	\N	\N	\N	100	t	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00
43da100b-6442-46d2-8052-b77a14dc2f8f	691604fe-b13f-40b3-ad27-944d02da94cb	MUJI-PEN-001-RED	Red	\N	\N	\N	50	t	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00
42fc6181-aad2-4bf7-b241-2b66ee3ac369	05501da3-73f0-4f65-a165-e80a074ea298	IKEA-BILLY-001-WHT	White	\N	\N	\N	20	t	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00
925a8fc8-9086-42a0-ad5f-1805ca33aff2	05501da3-73f0-4f65-a165-e80a074ea298	IKEA-BILLY-001-OAK	Oak Veneer	\N	\N	1400000.00	15	t	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00
8770a98a-a35c-44a2-a886-fc61ae81b220	cf1fa912-8eac-4c5f-ba9d-55374cd2afc9	MUJI-SHIRT-001-S	\N	S	\N	\N	30	t	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00
08f21619-d107-4648-b7d9-4d0231820e71	cf1fa912-8eac-4c5f-ba9d-55374cd2afc9	MUJI-SHIRT-001-M	\N	M	\N	\N	40	t	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00
b2440e4d-453f-4331-af3b-ce5700a5a8b4	cf1fa912-8eac-4c5f-ba9d-55374cd2afc9	MUJI-SHIRT-001-L	\N	L	\N	\N	30	t	2026-02-04 13:29:35.804168+00	2026-02-04 13:29:35.804168+00
\.


--
-- Data for Name: cart_items; Type: TABLE DATA; Schema: public; Owner: root
--

COPY public.cart_items (id, cart_id, product_id, variant_id, quantity, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: coupons; Type: TABLE DATA; Schema: public; Owner: root
--

COPY public.coupons (id, code, name, discount_type, discount_value, max_discount_amount, min_order_value, usage_limit, usage_count, is_active, valid_from, valid_until, created_at) FROM stdin;
72d312f3-88e4-49a5-89a9-d6c41b4f9610	WELCOME20	Giảm 20% cho đơn đầu tiên	percentage	20.00	\N	500000.00	\N	0	t	2026-02-04 14:09:35.182268+00	2026-03-06 14:09:35.182268+00	2026-02-04 14:09:35.182268+00
80a72e2a-f40e-4180-a8c1-40aacd08e41d	FREESHIP	Miễn phí vận chuyển	shipping	100.00	\N	300000.00	\N	0	t	2026-02-04 14:09:35.182268+00	2026-03-06 14:09:35.182268+00	2026-02-04 14:09:35.182268+00
6bca03b9-29bd-4a96-84c8-963f5be30f68	TET2026	Lì xì 50k	fixed	50000.00	\N	1000000.00	\N	0	t	2026-02-04 14:09:35.182268+00	2026-02-19 14:09:35.182268+00	2026-02-04 14:09:35.182268+00
\.


--
-- Data for Name: gifts; Type: TABLE DATA; Schema: public; Owner: root
--

COPY public.gifts (id, name, description, image_url, gift_type, product_id, variant_id, voucher_code, voucher_amount, min_order_value, max_quantity_per_order, total_quantity, remaining_quantity, start_date, end_date, is_active, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: orders; Type: TABLE DATA; Schema: public; Owner: root
--

COPY public.orders (id, order_number, user_id, customer_name, customer_email, customer_phone, shipping_address, subtotal, shipping_fee, discount_amount, total_amount, status, shipping_method, tracking_number, estimated_delivery, delivered_at, customer_note, created_at, updated_at) FROM stdin;
3161eb03-e05f-4ad8-a721-8f9138b1f3a2	ORD-20260204-001	71a01def-0abe-4bce-a8d2-0508f02b27ef	Nguyen Van A	nguyenvana@gmail.com	0909888777	{"address": "123 Le Loi, District 1, HCMC"}	1225000.00	30000.00	0.00	1255000.00	delivered	\N	\N	\N	\N	\N	2026-02-02 14:09:35.182268+00	2026-02-04 14:09:35.182268+00
734d2998-2478-490f-9c6d-9ed4fda29fd5	ORD-20260204-002	a3f93a01-eb11-411a-a45c-4deb8aa1e140	Le Thi B	lethib@gmail.com	0909666555	{"address": "456 Nguyen Hue, District 1, HCMC"}	1500000.00	0.00	0.00	1500000.00	processing	\N	\N	\N	\N	\N	2026-02-04 13:09:35.182268+00	2026-02-04 14:09:35.182268+00
\.


--
-- Data for Name: order_items; Type: TABLE DATA; Schema: public; Owner: root
--

COPY public.order_items (id, order_id, product_id, variant_id, product_name, variant_info, sku, unit_price, quantity, total_price, created_at) FROM stdin;
d3205703-a8e3-4916-9305-89752ac0f2ab	3161eb03-e05f-4ad8-a721-8f9138b1f3a2	691604fe-b13f-40b3-ad27-944d02da94cb	\N	Muji Gel Ink Ballpoint Pen 0.5mm	\N	\N	25000.00	1	25000.00	2026-02-04 14:09:35.182268+00
04514a43-576a-4d26-8d8d-deeb300f924c	3161eb03-e05f-4ad8-a721-8f9138b1f3a2	05501da3-73f0-4f65-a165-e80a074ea298	\N	IKEA BILLY Bookcase	\N	\N	1200000.00	1	1200000.00	2026-02-04 14:09:35.182268+00
d08fd6a9-ed75-45de-a1e9-783a76d230f2	734d2998-2478-490f-9c6d-9ed4fda29fd5	0d52c376-54e4-4984-916c-f64457e12857	\N	Muji Aroma Diffuser (Large)	\N	\N	1500000.00	1	1500000.00	2026-02-04 14:09:35.182268+00
\.


--
-- Data for Name: payments; Type: TABLE DATA; Schema: public; Owner: root
--

COPY public.payments (id, order_id, method, amount, currency, gateway_transaction_id, gateway_response, status, created_at, updated_at, completed_at) FROM stdin;
33f20299-80a6-4e32-9388-0fe80ce03633	3161eb03-e05f-4ad8-a721-8f9138b1f3a2	momo	1255000.00	VND	\N	\N	completed	2026-02-04 14:09:35.182268+00	2026-02-04 14:09:35.182268+00	2026-02-02 14:09:35.182268+00
c5f3cfa0-afcb-43f5-a176-feafeefc2975	734d2998-2478-490f-9c6d-9ed4fda29fd5	cod	1500000.00	VND	\N	\N	pending	2026-02-04 14:09:35.182268+00	2026-02-04 14:09:35.182268+00	\N
\.


--
-- Data for Name: product_gifts; Type: TABLE DATA; Schema: public; Owner: root
--

COPY public.product_gifts (id, product_id, gift_id, is_active, created_at) FROM stdin;
\.


--
-- Data for Name: product_images; Type: TABLE DATA; Schema: public; Owner: root
--

COPY public.product_images (id, product_id, variant_id, image_url, is_primary, alt_text, display_order, created_at) FROM stdin;
87fba829-d9d9-4c58-980b-39d5d2485ea9	0d52c376-54e4-4984-916c-f64457e12857	\N	/uploads/products/muji-aroma-diffuser-large.jpg	t	Muji Aroma Diffuser (Large)	1	2026-02-04 13:29:35.804168+00
54e95eaa-69ca-4eb9-9531-c617b5f6e543	691604fe-b13f-40b3-ad27-944d02da94cb	\N	/uploads/products/muji-gel-ink-pen-05.jpg	t	Muji Gel Ink Ballpoint Pen 0.5mm	1	2026-02-04 13:29:35.804168+00
864d12e5-24ef-4714-91c3-d5cb6064a48c	babbd322-f37b-4952-b1f9-5c3e344b013e	\N	/uploads/products/muji-pp-storage-box-wide.jpg	t	Muji PP Storage Box Wide	1	2026-02-04 13:29:35.804168+00
de353051-836b-4223-b09c-b69a957ef07b	6d4d50e3-9da2-4f67-83eb-14f736fbb428	\N	/uploads/products/muji-toning-water.jpg	t	Muji Sensitive Skin Toning Water	1	2026-02-04 13:29:35.804168+00
0e4e63ca-3579-4809-a285-ed1f6bc76b12	ec4754b5-dbdb-4efa-a572-6255357c6fa2	\N	/uploads/products/muji-neck-cushion.jpg	t	Muji Neck Cushion	1	2026-02-04 13:29:35.804168+00
8ba4a6ae-6c48-4d27-a54d-7a839779fd87	cf1fa912-8eac-4c5f-ba9d-55374cd2afc9	\N	/uploads/products/muji-cotton-tshirt.jpg	t	Muji Organic Cotton T-Shirt	1	2026-02-04 13:29:35.804168+00
764a4b29-9d01-497d-8f9c-3ec2abdeb504	e18934e4-17c1-443e-b2bb-61db669411bd	\N	/uploads/products/muji-flooring-mop.jpg	t	Muji Cleaning System - Flooring Mop	1	2026-02-04 13:29:35.804168+00
26681a65-c7e0-48cc-85fc-d87918855a30	6bebcd40-eeae-4659-a7a6-e607ddab3649	\N	/uploads/products/muji-oak-table.jpg	t	Muji Oak Wood Table	1	2026-02-04 13:29:35.804168+00
e907b3d7-500c-498d-a46e-933f46457a17	0cf7f979-6c58-42b4-aa16-2a97d34e71e6	\N	/uploads/products/muji-beads-sofa.jpg	t	Muji Beads Sofa	1	2026-02-04 13:29:35.804168+00
79bec6c6-2482-4f71-b454-573e91dd3c78	b1027636-85fc-4254-be83-6ce04a5f4ce2	\N	/uploads/products/muji-calculator.jpg	t	Muji Calculator	1	2026-02-04 13:29:35.804168+00
cedb58d3-f39c-4016-a82c-6faba5dbeef6	b8d32127-2a79-4d0d-bd60-8379ed67885a	\N	/uploads/products/muji-toothbrush-stand.jpg	t	Muji Toothbrush Stand	1	2026-02-04 13:29:35.804168+00
798c5d89-b469-4a6f-a37a-72bc07d4d1d1	34bb4139-df80-4369-b86a-da172c751c00	\N	/uploads/products/muji-cd-player.jpg	t	Muji Wall Mounted CD Player	1	2026-02-04 13:29:35.804168+00
d893683b-10b3-4107-9e05-9755d5d0d76a	79c3e6c3-18a3-4ebc-b99a-0c3f35252656	\N	/uploads/products/muji-eyelash-curler.jpg	t	Muji Portable Eyelash Curler	1	2026-02-04 13:29:35.804168+00
38afe337-2a20-47f4-8ba3-b2f0058a346b	73b25467-42b2-47f4-bf0c-d151a3f3743e	\N	/uploads/products/muji-cable-case.jpg	t	Muji Cable Case	1	2026-02-04 13:29:35.804168+00
63480d7d-44af-4844-9797-b84b72d6646e	66d07b89-a3df-4efd-a9a6-84e9ed420fb5	\N	/uploads/products/muji-notebook-set.jpg	t	Muji Notebook Set 5pcs	1	2026-02-04 13:29:35.804168+00
972304b4-cd2c-45c3-be86-024127e8bd7e	05501da3-73f0-4f65-a165-e80a074ea298	\N	/uploads/products/ikea-billy-bookcase.jpg	t	IKEA BILLY Bookcase	1	2026-02-04 13:29:35.804168+00
8f050dd9-eacd-4a27-8ee6-172014af8157	a9982a93-5b3f-423b-9710-744abb34ed6c	\N	/uploads/products/ikea-poang-armchair.jpg	t	IKEA POÄNG Armchair	1	2026-02-04 13:29:35.804168+00
9e9ed1dc-a1ed-4366-822d-b125f6f0cdbb	a727cde2-4ffa-4871-b69b-72084b2b0f30	\N	/uploads/products/ikea-kallax-shelf.jpg	t	IKEA KALLAX Shelf Unit	1	2026-02-04 13:29:35.804168+00
7bf00c13-7f69-4bf3-a399-6efa45457db3	576554b0-da16-440c-bb7a-034e6a4cede3	\N	/uploads/products/ikea-malm-chest.jpg	t	IKEA MALM Chest of 2 Drawers	1	2026-02-04 13:29:35.804168+00
29c42396-3aa7-45a3-8004-b9267e99df12	d107ffe0-7088-440f-9591-76b18ebe7ccb	\N	/uploads/products/ikea-fargrik-mug.jpg	t	IKEA FÄRGRIK Mug	1	2026-02-04 13:29:35.804168+00
b4b9c7ab-8044-4184-834e-315915dd5a99	59bb82ad-e3f6-420e-82a0-162e1fc7603f	\N	/uploads/products/ikea-lack-table.jpg	t	IKEA LACK Side Table	1	2026-02-04 13:29:35.804168+00
cc05ef62-f875-465a-8dc9-0099a80923ce	4a9c4f7e-0875-4a77-b8fa-6e39905f891a	\N	/uploads/products/ikea-frakta-bag.jpg	t	IKEA FRAKTA Bag	1	2026-02-04 13:29:35.804168+00
29d80373-cb30-4ce4-b4e2-567d9eaad0a1	ddd3546c-da1a-4900-86d0-2fbdeb7dbc89	\N	/uploads/products/ikea-raskog-trolley.jpg	t	IKEA RASKOG Trolley	1	2026-02-04 13:29:35.804168+00
74b36b95-4cf4-4923-936a-25a53532f88a	36bca1f1-f732-47ca-a15b-be2ccdffa00e	\N	/uploads/products/ikea-fejka-plant.jpg	t	IKEA FEJKA Artificial Plant	1	2026-02-04 13:29:35.804168+00
0d594bf6-84f7-4862-9920-924be8cb4622	49e2fd10-b92a-4b77-a38c-7027236e6b76	\N	/uploads/products/ikea-hemnes-shoe.jpg	t	IKEA HEMNES Shoe Cabinet	1	2026-02-04 13:29:35.804168+00
73a37c40-d933-4496-b0e8-7f47a56c959a	1849f8c4-0096-4392-b919-df783a8dc289	\N	/uploads/products/ikea-detolf-cabinet.jpg	t	IKEA DETOLF Glass Cabinet	1	2026-02-04 13:29:35.804168+00
a094e5f9-22a7-4243-b3bc-7f84d045f910	55f227f4-16f6-4f7f-83f3-e13f5cc60570	\N	/uploads/products/ikea-strandmon-chair.jpg	t	IKEA STRANDMON Wing Chair	1	2026-02-04 13:29:35.804168+00
841dc115-f704-48ac-a5bf-ea5203b46479	9de00fc4-4f5e-410e-a14b-1983aa570e2c	\N	/uploads/products/ikea-alex-drawer.jpg	t	IKEA ALEX Drawer Unit	1	2026-02-04 13:29:35.804168+00
b2f3c10f-5e78-44f9-a2a6-bbf516fc6d88	b6cf5735-6f90-4665-81ef-d061039c6270	\N	/uploads/products/ikea-ribba-frame.jpg	t	IKEA RIBBA Frame	1	2026-02-04 13:29:35.804168+00
dbea62f2-643b-47bb-a057-c35c651aac41	0541bb08-77fd-4a34-8281-e76b368376c5	\N	/uploads/products/ikea-kivik-sofa.jpg	t	IKEA KIVIK Sofa	1	2026-02-04 13:29:35.804168+00
\.


--
-- Data for Name: product_reviews; Type: TABLE DATA; Schema: public; Owner: root
--

COPY public.product_reviews (id, product_id, user_id, order_id, rating, title, comment, images, is_verified_purchase, is_approved, created_at, updated_at) FROM stdin;
906020c9-0bb4-4f4c-950e-90980e226b16	691604fe-b13f-40b3-ad27-944d02da94cb	71a01def-0abe-4bce-a8d2-0508f02b27ef	\N	5	Viết rất êm	Tôi rất thích bút này, mực ra đều và không bị tắc.	\N	t	t	2026-02-04 14:09:35.182268+00	2026-02-04 14:09:35.182268+00
1abf91bc-53fc-40cc-8c61-9a74fe1fd4e4	691604fe-b13f-40b3-ad27-944d02da94cb	a3f93a01-eb11-411a-a45c-4deb8aa1e140	\N	4	Tốt nhưng hơi đắt	Chất lượng tốt nhưng giá hơi cao so với bút thường.	\N	t	t	2026-02-04 14:09:35.182268+00	2026-02-04 14:09:35.182268+00
6da56e8e-5ef7-4353-87af-9528fded3f15	05501da3-73f0-4f65-a165-e80a074ea298	71a01def-0abe-4bce-a8d2-0508f02b27ef	\N	5	Tuyệt vời	Kệ rất đẹp và dễ lắp ráp. Phù hợp với phòng khách nhà tôi.	\N	t	t	2026-02-04 14:09:35.182268+00	2026-02-04 14:09:35.182268+00
\.


--
-- Data for Name: trending_keywords; Type: TABLE DATA; Schema: public; Owner: root
--

COPY public.trending_keywords (id, keyword, search_count, click_count, is_active, last_updated) FROM stdin;
ebfbe4e2-d16a-43c4-9667-e8ed7e8692b3	iphone 15	1	0	t	2026-02-04 14:01:51.423449+00
0961bc1e-469c-4c5c-9ec2-ef53ac45f567	Kệ sách	1500	800	t	2026-02-04 14:09:35.182268+00
6fb355bc-0774-4317-953a-0c19222ffe7c	Bàn làm việc	1200	600	t	2026-02-04 14:09:35.182268+00
fae77239-11dc-4400-b471-73fc910dd0ef	Ghế sofa	900	450	t	2026-02-04 14:09:35.182268+00
d396872b-377c-49e7-be01-f996cee78453	Đèn ngủ	850	400	t	2026-02-04 14:09:35.182268+00
61efc5bc-d402-4717-9345-f5e95b8f1a45	Hộp đựng đồ	700	300	t	2026-02-04 14:09:35.182268+00
\.


--
-- Data for Name: user_addresses; Type: TABLE DATA; Schema: public; Owner: root
--

COPY public.user_addresses (id, user_id, recipient_name, phone_number, address_line1, address_line2, city, province, district, ward, postal_code, country, address_type, is_default, created_at, updated_at) FROM stdin;
18d50e66-54f3-49e4-b806-5923c5c19a97	71a01def-0abe-4bce-a8d2-0508f02b27ef	Nguyen Van A	0909888777	123 Le Loi	\N	Ho Chi Minh	Ho Chi Minh	District 1	Ben Nghe	\N	Việt Nam	home	t	2026-02-04 14:09:35.182268+00	2026-02-04 14:09:35.182268+00
508e1613-c2de-4a1b-a00a-48487353bab3	a3f93a01-eb11-411a-a45c-4deb8aa1e140	Le Thi B	0909666555	456 Nguyen Hue	\N	Ho Chi Minh	Ho Chi Minh	District 1	Ben Nghe	\N	Việt Nam	office	t	2026-02-04 14:09:35.182268+00	2026-02-04 14:09:35.182268+00
\.


--
-- PostgreSQL database dump complete
--

\unrestrict WY4Mh0Srbf19fQrOQNIyz4kZ7u1aJsD6A3DXAaOvPas2cxObGaJfhqJaYOGzAAr

