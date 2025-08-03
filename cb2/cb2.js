const a = 5;
const arr = [1, 2, 3, 4, 5, 6];

a = 9;
console.log(a); // loi: khong the gan lai gia tri cho bien khai bao voi tu khoa const

arr.push(9);
console.log(arr); // khong loi: chi khong cho phep gan lai mang moi, co the thay doi noi dung mang
