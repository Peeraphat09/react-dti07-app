import React, { useState, useEffect } from 'react';
import DtiHeader from '../components/DtiHeader';

export default function DtiPage02() {

  // สร้าง state สำหรับเก็บข้อมูลจากฟอร์ม
  const [title, setTitle] = useState("");       
  const [fullname, setFullname] = useState(""); 
  const [faculty, setFaculty] = useState("");   
  const [showWelcome, setShowWelcome] = useState("");

  // useEffect จะทำงานทุกครั้งเมื่อ title, fullname, หรือ faculty เปลี่ยน
  useEffect(() => {
    // ถ้ามีการกรอกข้อมูลครบ 3 ช่องแล้ว
    if (title && fullname && faculty) {
      setShowWelcome(
        `สวัสดีคุณ${title} ${fullname} คณะ${faculty} ยินดีต้อนรับสู่ DTI React Course`
      );
    } else {
      // ถ้ายังไม่ครบให้เคลียร์ข้อความ
      setShowWelcome("");
    }
  }, [title, fullname, faculty]);

  return (
    <div>
      {/* ส่วนหัวของหน้า */}
      <DtiHeader title='DTI PAGE B' detail='Hey...^o^' />

      {/* หัวข้อใหญ่ */}
      <div className='mt-10 text-center text-blue-600 text-2xl font-bold'>
        การจัดการกับ State กับ Form
      </div>

      {/* กล่องฟอร์มหลัก */}
      <div className='mt-10 w-8/12 border-2 border-gray-200 mx-auto p-8 shadow-lg rounded-xl flex flex-col'>

        {/* กลุ่มเลือกคำนำหน้า */}
        <label>คำนำหน้า</label>
        <div className='flex gap-2 mt-2 mb-5'>
          <input onChange={(e) => setTitle(e.target.value)} type="radio" name='dtiTitle' value="นาย" /> นาย
          <input onChange={(e) => setTitle(e.target.value)} type="radio" name='dtiTitle' value="นาง" /> นาง
          <input onChange={(e) => setTitle(e.target.value)} type="radio" name='dtiTitle' value="นางสาว" /> นางสาว
        </div>

        {/* ช่องกรอกชื่อ */}
        <label>ป้อนชื่อ</label>
        <input
          value={fullname}
          onChange={(e) => setFullname(e.target.value)}
          type="text"
          className='border border-gray-600 p-2 mt-2 mb-5 rounded'
          placeholder='เช่น พีระภัทร'
        />

        {/* เมนูเลือกคณะ */}
        <label>คณะ</label>
        <select
          value={faculty}
          onChange={(e) => setFaculty(e.target.value)}
          className='border border-gray-400 p-2 mt-2 mb-5 rounded'
        >
          <option value="">--เลือกคณะ--</option>
          <option value="ศิลปศาสตร์และวิทยาศาสตร์">ศิลปศาสตร์และวิทยาศาสตร์</option>
          <option value="บริหารธุรกิจ">บริหารธุรกิจ</option>
          <option value="วิศวกรรมศาสตร์">วิศวกรรมศาสตร์</option>
          <option value="นิติศาสตร์">นิติศาสตร์</option>
        </select>

        {/* ปุ่ม (ตอนนี้ไม่จำเป็นต้องใช้ แต่เก็บไว้ได้เพื่อความสวยงาม) */}
        <button
          disabled
          className='bg-blue-400 text-white font-bold py-2 px-4 rounded opacity-60 cursor-not-allowed'>
          WELCOME
        </button>

        {/* ข้อความต้อนรับ (อัปเดตแบบเรียลไทม์) */}
        <h1 className='text-center font-bold text-3xl text-red-500 mt-10'>
          {showWelcome}
        </h1>
      </div>
    </div>
  );
}
