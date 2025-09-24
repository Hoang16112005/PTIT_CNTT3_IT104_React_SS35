import React from 'react'
import { BankOutlined, ContactsOutlined, DashboardOutlined, FileOutlined, LeftOutlined, LineChartOutlined, RightOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from 'react-redux';
import { changeMenu } from '../store/slices/Ex05';

export default function Ex5() {
    const result = useSelector((data: any) => {
        return data.bai5
    })
    const dispatch = useDispatch();

    const handleChange=()=>{
        dispatch(changeMenu())
    }
    return (
        <div>
            <div style={{ display: "flex", alignItems: "center" }}>
                <div>
                    <DashboardOutlined />
                </div>
                <div style={{ display: result ? "block" : "none" }}>
                    <p>Bảng điều khiển</p>
                </div>
            </div>
            {/* =============================================================================== */}
            <div style={{ display: "flex", alignItems: "center" }}>
                <div>
                    <ContactsOutlined />
                </div>
                <div style={{ display: result ? "block" : "none" }}>
                    <p>Tài khoản</p>
                </div>
            </div>
            {/* =============================================================================== */}

            <div style={{ display: "flex", alignItems: "center" }}>
                <div>
                    <BankOutlined />
                </div>
                <div style={{ display: result ? "block" : "none" }}>
                    <p>Tài sản</p>
                </div>
            </div>
            {/* =============================================================================== */}
            <div style={{ display: "flex", alignItems: "center" }}>
                <div>
                    <LineChartOutlined />
                </div>
                <div style={{ display: result ? "block" : "none" }}>
                    <p>Thống kê</p>
                </div>
            </div>
            {/* ================================================================================= */}
            <div style={{ display: "flex", alignItems: "center" }}>
                <div>
                    <FileOutlined />
                </div>
                <div style={{ display: result ? "block" : "none" }}>
                    <p>Tài liệu</p>
                </div>
            </div>
            {/* =============================================================================== */}
            <div style={{ display: "flex", alignItems: "center" }}>
                <div onClick={handleChange} style={{ cursor: "pointer" }}>
                    {result ? <LeftOutlined /> : <RightOutlined />}
                </div>
                <div style={{ display: result ? "block" : "none" }}>
                    <p>Thu gọn</p>
                </div>
            </div>
        </div>
    )
}
