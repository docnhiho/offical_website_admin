<?php

namespace Core\Helper;

abstract class Time {
    const FORMAT_RFC3339 = '[nam]-[thang]-[ngay]T[gio]:[phut]:[giay]+07:00';

    public $_ngay = '';
    public $_thang = '';
    public $_nam = '';
    public $_gio = '';
    public $_phut = '';
    public $_giay = '';
    public $_buoi = '';
    public $_thu = '';
    public $_strtime = '';
    public $_strtime_to_sql = '';

    public function __construct() {
        //
    }

    public function setTime($timestamp = 0) {
        if ($timestamp == 0) {
            return $this;
        }
        $strtime = date('H,i,s,a,D,d,m,Y', $timestamp);
        $artime = explode(",", $strtime);
        $this->_gio = $artime[0];
        $this->_phut = $artime[1];
        $this->_giay = $artime[2];
        $this->_buoi = $artime[3];
        $this->_thu = $artime[4];
        $this->_ngay = $artime[5];
        $this->_thang = $artime[6];
        $this->_nam = $artime[7];
        if ($this->_buoi == "am") {
            $this->_buoi = "sáng";
        } else {
            $this->_buoi = "chiều";
        }
        if ($this->_thu == "Mon") {
            $this->_thu = "thứ hai";
        }
        if ($this->_thu == "Tue") {
            $this->_thu = "thứ ba";
        }
        if ($this->_thu == "Wed") {
            $this->_thu = "thứ tư";
        }
        if ($this->_thu == "Thu") {
            $this->_thu = "thứ năm";
        }
        if ($this->_thu == "Fri") {
            $this->_thu = "thứ sáu";
        }
        if ($this->_thu == "Sat") {
            $this->_thu = "thứ bảy";
        }
        if ($this->_thu == "Sun") {
            $this->_thu = "chủ nhật";
        }
        $this->_strtime = $this->_gio . ":" . $this->_phut . "," . $this->_ngay . "/" . $this->_thang . "/" . $this->_nam;
        $this->_strtime_to_sql = $this->_nam . "-" . $this->_thang . "-" . $this->_ngay . " " . $this->_gio . ":" . $this->_phut . ":" . $this->_giay;
        return $this;
    }

    public function toString($format = "[nam]-[thang]-[ngay] [gio]:[phut]:[giay]") {
        return str_replace(array('[ngay]', '[thang]', '[nam]', '[gio]', '[phut]', '[giay]', '[buoi]', '[thu]'), array($this->_ngay, $this->_thang, $this->_nam, $this->_gio, $this->_phut, $this->_giay, $this->_buoi, $this->_thu), $format);
    }

    /**
     * Get the string present long of time from timestamp to current moment
     * @param int $timestamp
     * @return string
     */
    public static function timeago(null|int $timestamp = -1): string {
        if ($timestamp == -1) {
            return "";
        }
        $now = time();
        $duration = $now - $timestamp; //giây
        if ($duration < 60) {
            return $duration . " giây trước";
        }
        $duration = floor($duration / 60); //phút
        if ($duration < 60) {
            return $duration . " phút trước";
        }
        $duration = floor($duration / 60); //giờ
        if ($duration < 24) {
            return $duration . " giờ trước";
        }
        $duration = floor($duration / 24); //ngày
        if ($duration < 30) {
            return $duration . " ngày trước";
        }
        $duration = floor($duration / 30); //tháng
        if ($duration < 12) {
            return $duration . " tháng trước";
        }
        $duration = floor($duration / 12); //năm
        return $duration . " năm trước";
    }
}