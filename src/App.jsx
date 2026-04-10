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

import React, { useState } from 'react';
import styled from 'styled-components'; // [cite: 313, 316]

// 1. 스타일 설정 (styled-components 사용) [cite: 316]
const Container = styled.div`
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const InputSection = styled.div`
  margin-bottom: 20px;
`;

const MemoItem = styled.div`
  display: flex;
  justify-content: space-between;
  width: 300px;
  padding: 10px;
  border: 1px solid #ccc;
  margin-bottom: 10px;
  background-color: #f9f9f9;
`;

function App() {
  // 2. 상태 관리 (useState 훅 사용) [cite: 325, 330]
  const [text, setText] = useState(''); // 입력창의 텍스트
  const [memos, setMemos] = useState([]); // 메모 리스트 배열

  // 3. 메모 추가 함수 [cite: 337, 340]
  const addMemo = () => {
    if (text === '') return; // 빈 내용이면 추가 안 함
    setMemos([text, ...memos]); // 새로운 메모를 위로 추가 
    setText(''); // 입력창 비우기
  };

  // 4. 메모 삭제 함수
  const deleteMemo = (index) => {
    setMemos(memos.filter((_, i) => i !== index));
  };

  return (
    <Container>
      <h1>나의 메모리스트</h1>
      <InputSection>
        <input 
          value={text} 
          onChange={(e) => setText(e.target.value)} 
          placeholder="메모를 입력하세요"
        />
        <button onClick={addMemo}>추가</button>
      </InputSection>

      {/* 5. 리스트 렌더링 */}
      {memos.map((memo, index) => (
        <MemoItem key={index}>
          <span>{memo}</span>
          <button onClick={() => deleteMemo(index)}>삭제</button>
        </MemoItem>
      ))}
    </Container>
  );
}

export default App;




