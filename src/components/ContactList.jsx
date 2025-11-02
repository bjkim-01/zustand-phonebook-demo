import React, { useState } from "react";
import usePhoneBookStore from "../stores/usePhoneBookStore";
import { Button, Checkbox, TextField } from "@mui/material";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";

const ContactList = () => {
  const { phoneBook, deleteContacts } = usePhoneBookStore();
  const [search, setSearch] = useState("");
  const [selectedCard, setSelectedCard] = useState([]);

  const filteredList = phoneBook.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.phoneNumber.includes(search)
  );

  const handleSelect = (id) => {
    setSelectedCard((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    // 이미 모두 선택된 경우 → 모두 해제
    if (filteredList.every((item) => selectedCard.includes(item.id))) {
      setSelectedCard([]);
    } else {
      // 그렇지 않으면 → 현재 검색된 리스트 모두 선택
      setSelectedCard(filteredList.map((item) => item.id));
    }
  };

  const handleDelete = () => {
    if (selectedCard.length === 0) return;

    if (window.confirm(`${selectedCard.length}개 연락처를 삭제할까요?`)) {
      deleteContacts(selectedCard);
      setSelectedCard([]);
    }
  };

  return (
    <div>
      <div className="search-bar">
        <SearchRoundedIcon />
        <TextField
          fullWidth
          label="이름 또는 전화번호로 검색"
          variant="outlined"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="excel-download-div">
        {/* ✅ 전체 선택 체크박스 */}
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <Checkbox
            checked={
              filteredList.length > 0 &&
              filteredList.every((item) => selectedCard.includes(item.id))
            }
            indeterminate={
              selectedCard.length > 0 &&
              !filteredList.every((item) => selectedCard.includes(item.id))
            }
            onChange={handleSelectAll}
          />
          검색수: {filteredList.length} / 선택수: {selectedCard.length}
        </div>

        <div style={{ display: "flex", gap: "6px" }}>
          {/* <Button variant="outlined" disabled={selectedCard.length === 0}>
            엑셀로 다운로드
          </Button> */}
          <Button
            variant="contained"
            color="error"
            disabled={selectedCard.length === 0}
            onClick={handleDelete}
          >
            삭제
          </Button>
        </div>
      </div>

      <hr />

      {filteredList.map((item) => {
        const checked = selectedCard.includes(item.id);

        return (
          <div
            key={item.id}
            className={`contact-list-card ${checked ? "selected" : ""}`}
            onClick={() => handleSelect(item.id)}
          >
            <div className="card-top">
              <Checkbox
                checked={checked}
                onClick={(e) => e.stopPropagation()}
                onChange={() => handleSelect(item.id)}
              />
              <h2>{item.name}</h2>
            </div>
            <p>{item.phoneNumber}</p>
          </div>
        );
      })}
    </div>
  );
};

export default ContactList;
