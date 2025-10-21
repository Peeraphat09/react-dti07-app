import React from "react";
import DtiHeader from "../components/DtiHeader";
import { useState } from "react";
import { useEffect } from "react";

export default function DtiPage01() {
  // สร้าง state เพื่อจัดการข้อมูลใน component
  const [money, setMoney] = useState("");
  const [people, setPeople] = useState("");
  const [moneyShare, setMoneyShare] = useState("0.00");

  const calMoneyShare = () => {
    //คำนวณพร้อมกับกำหนดค่าให้กับ moneyShare
    if (money == "" || people == "") {
      setMoneyShare("0.00");
      return;
    }
    let moneyInput = parseFloat(money);
    let peopleInput = parseInt(people);
    let result = moneyInput / peopleInput;
    setMoneyShare(result.toLocaleString("th-TH", {
      maximumFractionDigits: 2,
      minimumFractionDigits: 2
    }));
  };

  useEffect(() => {
    //จะทำงานตอน Component หนึ่งๆ เริ่มทำงาน กับทุกครั้งที่ค่าตัวแปรที่อยู่ใน [] มีการเปลี่ยนแปลง
    calMoneyShare();
  }, [money, people]);

  const handleInputPeople = (e) => {
    setPeople(e.target.value);
  };

  const handleCalMoneyShareClick = () => {
    // validate
    if (money == "" || people == "") {
      alert("กรุณาป้อนข้อมูลให้ครบถ้วน");
      return;
    }

    if (people <= 0) {
      alert("จำนวนคนต้องไม่เท่ากับศูนย์");
      return;
    }
  };

  return (
    <div>
      <DtiHeader title="DTI PAGE A" detail="HELLO...^_^" />

      <div className="mt-10 text-center text-blue-600 text-2xl font-bold">
        Money Share V1.0
      </div>

      <div className="mt-10 w-8/12 border-2 border-gray-200 mx-auto p-8 shadow-lg rounded-xl flex flex-col">
        <label>ป้อนเงิน (บาท) </label>
        <input
          value={money}
          placeholder="0.00"
          onChange={(e) => setMoney(e.target.value)}
          type="number"
          className="border border-gray-200 p-2 mt-2 mb-5"
        />
        <label>ป้อนคน (คน)</label>
        <input
          value={people}
          placeholder="0"
          onChange={handleInputPeople}
          type="number"
          className="border border-gray-200 p-2 mt-2 mb-5"
        />
        <button
          onClick={handleCalMoneyShareClick}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
          คำนวณ
        </button>

        <div className="text-center mt-5">
          หารกันคนละครึ่ง
          <span className="mt-5 text-2xl text-red-600 font-bold">
            {moneyShare}
          </span>
        </div>
      </div>
    </div>
  );
}
