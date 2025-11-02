import { Box, Button, TextField } from "@mui/material";
import React, { useState } from "react";
import usePhoneBookStore from "../stores/usePhoneBookStore";

const ContactForm = () => {
  const [name, setName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const { addContact } = usePhoneBookStore();

  const handleAddContact = () => {
    // 연락처 저장 장소: 배열 필요 phoneBook
    // 연락처 추가
    if (!name.trim() || !phoneNumber.trim()) return;
    addContact(name, phoneNumber);
  };

  return (
    <Box
      display="flex"
      flexDirection="column"
      gap={2}
      className="contact-form-box"
    >
      <TextField
        id="name12"
        label="이름"
        variant="outlined"
        onChange={(e) => setName(e.target.value)}
      />
      <TextField
        id="phone-number"
        label="전화번호"
        variant="outlined"
        onChange={(e) => setPhoneNumber(e.target.value)}
      />
      <Button variant="contained" size="large" onClick={handleAddContact}>
        추가
      </Button>
      <div>
        <hr />
        입력된 내용: 
        <h3>이름: {name}</h3>
        <h3>전화번호: {phoneNumber}</h3>
      </div>
    </Box>
  );
};

export default ContactForm;
