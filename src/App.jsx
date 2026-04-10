/*import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import MyComponent from './MyComponent'

function App() {
  const school = "서경대학교";
  const club = "멋쟁이사자처럼";
  return (
    <div>
      <h1>부모 컴포넌트</h1>
    <MyComponent name={school} age={club} />
    </div>
  );
}

export default App;*/

// import Profile from "./Profile";

// function App() {
//   return (
//     <>
//     <Profile
//     name="김윤정"
//     gender="여성"
//     department="파이낸스앤테크학과"
//     viewCount={1000}
//     />
//     </>

//   );
// }

// export default App;

//
/*import styled from "styled-components";

const Button = styled.button`
width: 450px;
padding: 16px;
background-color: #C6E400;
border: 1px solid black;
font-size: 18px;
font-weight: bold;
border-radius: 0px;
cursor: pointer;
`;

function App() {
return (
<Button>로그인</Button>
);
}
export default App;*/

//

//
//

/*import{useState} from "react";

function App() {
  const [text, setText] = useState("");

  function handleChange(e) {
    setText(e.target.value);
  }

  function handleClick() {
    alert(text);
  }

  return (
    <div>
      <input type="text" onChange={handleChange} />
      <button onClick={handleClick}>확인</button>
      </div>
  );
}

export default App;*/

//


import React, { useState } from 'react';
import styled from 'styled-components';

// 1. 전체 배경 및 레이아웃
const Container = styled.div`
  min-height: 100vh;
  background-color: #f0f2f5;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 50px 20px;
  font-family: 'Pretendard', sans-serif;
`;

const Title = styled.h1`
  color: #333;
  margin-bottom: 30px;
`;

// 2. 입력창 영역
const InputWrapper = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 40px;
  width: 100%;
  max-width: 400px;
`;

const StyledInput = styled.input`
  flex: 1;
  padding: 12px 15px;
  border: 2px solid #ddd;
  border-radius: 8px;
  outline: none;
  &:focus { border-color: #C6E400; } // 세션 자료의 시그니처 컬러 활용
`;

const AddButton = styled.button`
  padding: 10px 20px;
  background-color: #C6E400;
  border: none;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  &:hover { background-color: #b3cc00; }
`;

// 3. 메모 아이템 카드 스타일
const MemoCard = styled.div`
  background: white;
  width: 100%;
  max-width: 400px;
  padding: 15px 20px;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  /* 애니메이션 효과: 새 메모가 위에서 나타날 때 자연스럽게 */
  transition: transform 0.2s;
  &:hover { transform: translateY(-3px); }
`;

const DeleteButton = styled.button`
  background-color: #ff4d4f;
  color: white;
  border: none;
  padding: 5px 10px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 12px;
  &:hover { background-color: #d9363e; }
`;

function App() {
  const [inputValue, setInputValue] = useState('');
  const [memoList, setMemoList] = useState([]);

  // 추가 기능: 새로운 텍스트가 위로 올라가게 처리 
  const handleAdd = () => {
    if (inputValue.trim() === '') return;
    setMemoList([inputValue, ...memoList]); // 기존 리스트 앞에 추가
    setInputValue('');
  };

  // 삭제 기능: 클릭한 항목만 제외하고 필터링 
  const handleDelete = (index) => {
    const newList = memoList.filter((_, i) => i !== index);
    setMemoList(newList);
  };

  return (
    <Container>
      <Title>나의 메모리스트</Title>
      
      <InputWrapper>
        <StyledInput 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="오늘의 할 일을 적어보세요"
        />
        <AddButton onClick={handleAdd}>추가</AddButton>
      </InputWrapper>

      {/* 필수 조건: 입력한 텍스트와 삭제 버튼이 포함된 박스  */}
      {memoList.map((item, index) => (
        <MemoCard key={index}>
          <span>{item}</span>
          <DeleteButton onClick={() => handleDelete(index)}>삭제</DeleteButton>
        </MemoCard>
      ))}
    </Container>
  );
}

export default App;

