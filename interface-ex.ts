

// 객체의 형태 정의 - interface 
/*interface Person{
    name: string;
    age: number;
}

// 사용 Person 객체를 사용

let person: Person = {

    name : "홍길동", 
    age : 25

}

// 출력

console.log(`이름 ${person.name}, 나이:${person.age}`); */



// ? (선택적 속성을 의미)

interface User {

    readonly id: number; // readonly 읽기 전용
    name: string;
    age?: number;

}

// User 객체 사용

let user1 : User = {id :1 , name: "김철수"};
let user2 : User = {id :2 , name : "이영희", age : 24}


user2.name = "박상희";
//user2.id = 3


console.log(`이름: ${user1.name}, 나이: ${user1.age}`);
console.log(`이름: ${user2.name}, 나이: ${user2.age}`);





