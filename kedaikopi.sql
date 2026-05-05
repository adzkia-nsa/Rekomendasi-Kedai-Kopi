-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: May 04, 2026 at 07:25 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `kedaikopi`
--

-- --------------------------------------------------------

--
-- Table structure for table `cafe`
--

CREATE TABLE `cafe` (
  `id` int(50) NOT NULL,
  `nama` varchar(50) NOT NULL,
  `rating` decimal(50,0) NOT NULL,
  `deskripsi` text NOT NULL,
  `fasilitas` text NOT NULL,
  `gambar` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `cafe`
--

INSERT INTO `cafe` (`id`, `nama`, `rating`, `deskripsi`, `fasilitas`, `gambar`) VALUES
(1, 'Piknik Coffee Eatery', 5, 'Cafe populer di Purbalingga yang menawarkan suasana nyaman untuk nongkrong, bekerja, atau berbuka puasa. Mereka menyediakan berbagai menu Indonesian dan Western, kopi susu khas, serta camilan dengan harga terjangkau.', 'Wi-Fi, Smoking area, Mushola', 'piknik.PNG'),
(2, 'Titik Mula Coffee & Eats', 4, 'Tempat nongkrong estetik di Purbalingga dengan konsep industrial. Cocok buat yang mau nugas karena suasananya tenang dan kopinya mantap.', 'Indoor AC, Stopkontak, Outdoor Area', 'tikmul.PNG'),
(3, 'Bangjo Space & Kitchen', 4, 'Space luas dengan pilihan makanan berat yang beragam. Salah satu spot favorit komunitas di Purbalingga.', 'Parkir Luas, Live Music, Meeting Room', 'bangjo.PNG'),
(4, 'Arasta Alpha', 5, 'Coffeeshop modern di Purwokerto dengan pelayanan bintang lima. Terkenal dengan racikan manual brew-nya yang juara.', 'Specialty Coffee, Full AC, Barista Friendly', 'arasta.PNG'),
(5, 'Lav Cafe Purwokerto', 5, 'Cafe dengan view kota Purwokerto yang cantik. Interior mewah tapi harga tetap masuk akal buat mahasiswa.', 'Rooftop, Instagrammable, VIP Room', 'lav.PNG'),
(6, 'Kopi Calf Signature', 5, 'Spesialis kopi susu kekinian dengan tekstur creamy. Tempatnya minimalis tapi selalu ramai pengunjung.', 'Takeaway Ready, Minimalist Design, Fast WiFi', 'calf.PNG');

-- --------------------------------------------------------

--
-- Table structure for table `ulasan`
--

CREATE TABLE `ulasan` (
  `id` int(50) NOT NULL,
  `cafe_id` int(50) NOT NULL,
  `nama_user` varchar(50) NOT NULL,
  `komentar` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `ulasan`
--

INSERT INTO `ulasan` (`id`, `cafe_id`, `nama_user`, `komentar`) VALUES
(1, 1, 'Nawaf Muhamad', 'Makanan nya enak², menu yang paling enak menurut ku tongseng nya. Pelayanan oke'),
(2, 2, 'Andi Kopi', 'Tempatnya cozy banget buat nugas sore-sore. Kopinya strong!'),
(3, 3, 'Sari Foodie', 'Makanannya porsi besar dan harganya bersahabat. Rekomended!'),
(4, 4, 'Budi Brew', 'Beans-nya banyak pilihan. Baristanya edukatif banget soal kopi.'),
(5, 5, 'Rina Selfie', 'View malam harinya cakep banget buat foto-foto!'),
(6, 6, 'Gery Milk', 'Kopi susu signature-nya nggak ada lawan, creamy banget!'),
(7, 4, 'Admin Utama', 'Tempatnya bagus bgtt, 3 lantai. sukak!'),
(8, 1, 'Admin Utama', 'Bagus bgt!! ada live musik nya juga. keren pokoknya!');

-- --------------------------------------------------------

--
-- Table structure for table `user`
--

CREATE TABLE `user` (
  `id` int(11) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(100) NOT NULL,
  `username` varchar(100) NOT NULL,
  `role` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `user`
--

INSERT INTO `user` (`id`, `email`, `password`, `username`, `role`) VALUES
(1, '', '', '', '\'admin\' \'user\''),
(2, 'admin@gmail.com', '100709', 'Admin Utama', 'admin');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `cafe`
--
ALTER TABLE `cafe`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `ulasan`
--
ALTER TABLE `ulasan`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `user`
--
ALTER TABLE `user`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `cafe`
--
ALTER TABLE `cafe`
  MODIFY `id` int(50) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `ulasan`
--
ALTER TABLE `ulasan`
  MODIFY `id` int(50) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `user`
--
ALTER TABLE `user`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
