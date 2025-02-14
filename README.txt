Hướng dẫn:
1. Download source code from git, xóa thư mục .git, .idea bên trong
2. Cấu hình virtual host window
3. cấu hình virtual host xampp: thư mục cài đặt xampp > apache > conf > extra > httpd-ssl.conf. Thêm đoạn sau:
		<VirtualHost *:443>
			DocumentRoot "C:/xampp/htdocs/livi.local"
			ServerName livi.local
			SSLEngine on
			SSLCertificateFile "C:/xampp/apache/conf/ssl.crt/server.crt"
			SSLCertificateKeyFile "C:/xampp/apache/conf/ssl.key/server.key"
		</VirtualHost>

	- Thư mục cài đặt xampp > apache > conf > extra > httpd-vhosts.conf
		<VirtualHost *:80>
			ServerAdmin livi.local
			DocumentRoot "C:/xampp/htdocs/official_website"
			ServerName livi.local
			ErrorLog "logs/dummy-host2.example.com-error.log"
			CustomLog "logs/dummy-host2.example.com-access.log" common
		</VirtualHost>

4. Setup database, truy cập localhost/phpmyadmin > tạo database mới > import dữ liệu từ file
5. Cài đặt Composer, sau đó chạy lệnh composer install trên cmd để cài vendor.
6. Kiểm tra thư mục App/logs có tồn tại hay không, nếu không, tạo thêm thư mục logs
7. Mở code và chỉnh sửa các file theo domain đã cài.
	- .htaccess
	- App/Config/Routes.php
	- App/Config/Db.php
	- App/Base/ViewPublic.php, hàm setDefaultData()