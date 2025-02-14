-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Máy chủ: 127.0.0.1
-- Thời gian đã tạo: Th1 08, 2024 lúc 03:31 PM
-- Phiên bản máy phục vụ: 10.4.28-MariaDB
-- Phiên bản PHP: 8.0.28

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Cơ sở dữ liệu: `db`
--

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `contact_form`
--

CREATE TABLE `contact_form` (
  `id` bigint(20) NOT NULL,
  `m_email` varchar(100) DEFAULT NULL,
  `m_content` longtext NOT NULL,
  `m_time` bigint(20) DEFAULT NULL,
  `m_id_user` bigint(20) DEFAULT NULL,
  `m_fromlink` varchar(300) DEFAULT NULL
) ENGINE=MyISAM DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `contact_form`
--

INSERT INTO `contact_form` (`id`, `m_email`, `m_content`, `m_time`, `m_id_user`, `m_fromlink`) VALUES
(4, 'kymngan1003@gmail.com', 'Mình thấy website hoạt động rất tốt', 1676362733, 1, 'http://livi.local/admin/contactForm'),
(5, 'kymngan1003@gmail.com', 'hehe', 1676422863, 1, 'http://livi.local'),
(6, 'kymngan1003@gmail.com', 'hehehe', 1676436439, 1, 'http://livi.local');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `param`
--

CREATE TABLE `param` (
  `m_name` varchar(100) CHARACTER SET utf8 COLLATE utf8_unicode_ci NOT NULL,
  `m_id_group` bigint(20) DEFAULT -1,
  `m_value` text CHARACTER SET utf8 COLLATE utf8_unicode_ci DEFAULT NULL,
  `m_comment` varchar(200) CHARACTER SET utf8 COLLATE utf8_unicode_ci DEFAULT NULL
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `param`
--

INSERT INTO `param` (`m_name`, `m_id_group`, `m_value`, `m_comment`) VALUES
('site_name', 3, 'ten website mới', 'Name of your website'),
('param mới', 3, 'ten website mới', ''),
('website.domain', 5, 'livi.local', 'Domain of website, is only for display purpose.'),
('company.phone', 6, '039.739.3535', ''),
('company.address', 6, '39, Le Duan street, District 1, Ho Chi Minh city', ''),
('company.name', 6, 'Light Vision Company', ''),
('company.email', 6, 'kymngan1003@gmail.com', ''),
('website.gaID', 5, '', 'Code of Google Analytics, Ex: G-123456789');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `param_group`
--

CREATE TABLE `param_group` (
  `id` bigint(20) NOT NULL,
  `m_name` varchar(255) NOT NULL,
  `m_note` text DEFAULT NULL
) ENGINE=MyISAM DEFAULT CHARSET=utf8 COLLATE=utf8_general_ci;

--
-- Đang đổ dữ liệu cho bảng `param_group`
--

INSERT INTO `param_group` (`id`, `m_name`, `m_note`) VALUES
(6, 'Company Information', ''),
(5, 'Website Information', '');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `reset_pass`
--

CREATE TABLE `reset_pass` (
  `id` bigint(20) NOT NULL,
  `m_id_user` bigint(20) NOT NULL,
  `m_token` varchar(256) NOT NULL,
  `m_time` bigint(20) NOT NULL,
  `m_numcheck` tinyint(4) NOT NULL DEFAULT 0
) ENGINE=MyISAM DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `sessions`
--

CREATE TABLE `sessions` (
  `recid` bigint(20) NOT NULL,
  `id` varchar(128) NOT NULL,
  `data` text NOT NULL,
  `expires` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `sessions`
--

INSERT INTO `sessions` (`recid`, `id`, `data`, `expires`) VALUES
(10, 'kbvogt3lnlv4sf2pvvp1nvsbd3', 'user-info|a:5:{s:2:\"id\";i:1;s:8:\"username\";s:2:\"u1\";s:4:\"name\";s:12:\"User test 01\";s:4:\"role\";i:2;s:6:\"gender\";i:1;}', 1704810633);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `statistic_access`
--

CREATE TABLE `statistic_access` (
  `id` bigint(20) NOT NULL,
  `m_year` smallint(11) NOT NULL,
  `m_month` tinyint(11) NOT NULL,
  `m_date` tinyint(11) NOT NULL,
  `m_hour` tinyint(11) NOT NULL,
  `m_total` mediumint(11) NOT NULL DEFAULT 0
) ENGINE=MyISAM DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `user`
--

CREATE TABLE `user` (
  `id` bigint(20) NOT NULL,
  `m_fb_token` varchar(100) DEFAULT NULL,
  `m_username` varchar(50) DEFAULT NULL,
  `m_password` varchar(200) DEFAULT NULL,
  `m_name` varchar(200) NOT NULL,
  `m_name_search` varchar(100) DEFAULT NULL,
  `m_role` int(11) NOT NULL DEFAULT 1,
  `m_gender` int(11) NOT NULL DEFAULT 1,
  `m_phone` varchar(20) DEFAULT NULL,
  `m_email` varchar(50) DEFAULT NULL,
  `m_birthday` varchar(30) DEFAULT NULL,
  `m_address` varchar(100) DEFAULT NULL,
  `m_lock` int(11) DEFAULT 0,
  `m_time_online` int(11) DEFAULT NULL,
  `m_time_create` int(20) DEFAULT NULL,
  `m_file_type` varchar(10) DEFAULT 'gif',
  `m_avatar_hide` int(11) NOT NULL DEFAULT 0
) ENGINE=MyISAM DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `user`
--

INSERT INTO `user` (`id`, `m_fb_token`, `m_username`, `m_password`, `m_name`, `m_name_search`, `m_role`, `m_gender`, `m_phone`, `m_email`, `m_birthday`,  `m_address`, `m_lock`, `m_time_online`, `m_time_create`, `m_file_type`, `m_avatar_hide`) VALUES
(1, NULL, 'admin', '9faef21252897d42f6ddc30fa1799beed88deb50', 'Trần Thị Kim Ngân', 'Trầnsss Thịsss Kimsss Ngânsss', 3, 2, '', 'kymngan1003@gmail.com', '1998-03-10', '', 0, 1704721086, NULL, 'jpg', 0);

--
-- Chỉ mục cho các bảng đã đổ
--

--
-- Chỉ mục cho bảng `contact_form`
--
ALTER TABLE `contact_form`
  ADD PRIMARY KEY (`id`);

--
-- Chỉ mục cho bảng `param`
--
ALTER TABLE `param`
  ADD PRIMARY KEY (`m_name`);

--
-- Chỉ mục cho bảng `param_group`
--
ALTER TABLE `param_group`
  ADD PRIMARY KEY (`id`);


--
-- Chỉ mục cho bảng `reset_pass`
--
ALTER TABLE `reset_pass`
  ADD PRIMARY KEY (`id`),
  ADD KEY `m_id_user` (`m_id_user`);

--
-- Chỉ mục cho bảng `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`recid`),
  ADD UNIQUE KEY `id` (`id`);

--
-- Chỉ mục cho bảng `statistic_access`
--
ALTER TABLE `statistic_access`
  ADD PRIMARY KEY (`id`);

--
-- Chỉ mục cho bảng `user`
--
ALTER TABLE `user`
  ADD PRIMARY KEY (`id`);
ALTER TABLE `user` ADD FULLTEXT KEY `m_name_search` (`m_name_search`);

--
-- AUTO_INCREMENT cho các bảng đã đổ
--

--
-- AUTO_INCREMENT cho bảng `contact_form`
--
ALTER TABLE `contact_form`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT cho bảng `param_group`
--
ALTER TABLE `param_group`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT cho bảng `reset_pass`
--
ALTER TABLE `reset_pass`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT cho bảng `sessions`
--
ALTER TABLE `sessions`
  MODIFY `recid` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT cho bảng `statistic_access`
--
ALTER TABLE `statistic_access`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `user`
--
ALTER TABLE `user`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
