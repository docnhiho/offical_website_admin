<?php
namespace Core\Helper;
class ApiResult{
    const STATUS_OK = 'OK';
    const STATUS_NG = 'NG';
    public string $status;
    public string $msg;
    public array $data;
    
    public function __construct($status = self::STATUS_OK, $msg = '') {
        $this->status = $status;
        $this->msg = $msg;
        $this->data = [];
    }
    
    public function output(): string{
        return json_encode([
            'status' => $this->status,
            'msg' => $this->msg,
            'data' => $this->data,
        ], JSON_UNESCAPED_UNICODE);
    }

    public function setOK(string $msg = ''): ApiResult{
        $this->status = self::STATUS_OK;
        $this->msg = $msg;
        return $this;
    }

    public function setNG(string $msg = ''): ApiResult{
        $this->status = self::STATUS_NG;
        $this->msg = $msg;
        return $this;
    }
}