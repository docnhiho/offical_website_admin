<?php

namespace Core\Helper;

class Paging {

    // Input properties
    private int $itemPerPage = 10;
    private int $totalItem = 0;
    private int $currentPage = 1;

    // Calc properties
    private int $offset = 0;
    private int $totalPage = 0;
    private array $listPage = [];

    public function __construct() {
        $this->paging();
        return $this;
    }

    public function setItemPerPage($itemPerPage): Paging {
        $this->itemPerPage = $itemPerPage;
        $this->paging();
        return $this;
    }

    public function setCurrentPage($currentPage): Paging {
        $this->currentPage = $currentPage;
        $this->paging();
        return $this;
    }

    public function setTotalItem($totalItem): Paging {
        $this->totalItem = $totalItem;
        $this->paging();
        return $this;
    }

    /**
     * @return int
     */
    public function getItemPerPage(): int {
        return $this->itemPerPage;
    }

    /**
     * @return int
     */
    public function getTotalItem(): int {
        return $this->totalItem;
    }

    /**
     * @return int
     */
    public function getCurrentPage(): int {
        return $this->currentPage;
    }

    public function getOffset(): int {
        return $this->offset;
    }
    public function getTotalPage(): int {
        return $this->totalPage;
    }

    public function getListPage(): array {
        return $this->listPage;
    }

    // For internal use ONLY

    private function paging() {
        // calc offset to start getting data
        $this->calcOffset();
        // calc total page
        $this->calcTotalPage();
        // calc list page
        $this->calcListPage();
    }

    private function calcOffset(): void {
        $this->offset = ($this->currentPage - 1) * $this->itemPerPage;
    }
    private function calcTotalPage(): void {
        $this->totalPage = ceil($this->totalItem / $this->itemPerPage);
    }

    private function calcListPage(): void {
        $this->listPage = [1, $this->totalPage];
        $left = $this->currentPage - 2;
        if ($left < 1) {
            $left = 1;
        }
        $right = $left + 4;
        if ($right > $this->totalPage) {
            $right = $this->totalPage;
            $left = $right - 4;
            if ($left < 1) {
                $left = 1;
            }
        }
        for ($i = $left; $i <= $right; $i++) {
            array_push($this->listPage, $i);
        }
        $this->listPage = array_unique($this->listPage);
        sort($this->listPage);
    }

}
