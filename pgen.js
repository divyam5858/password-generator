let password = document.getElementById("pw");
let h1 = document.getElementById("h1");
let pas = document.getElementsByTagName("h3")[0];

function copy() {
  let con = confirm("do you want to copy");
  if (con) {
    password.select();
    document.execCommand("copy");
    alert("password is copied")
  }
}

let show = document.getElementById("show");
show.addEventListener("click", () => {
  if (password.type === "password") {
    password.type = "text";
  } else {
    password.type = "password";
  }
});

let uc = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let lc = "abcdefghijklmnopqrstuvwxyz";
let n = "0123456789";
let sc = "~!@#$%^&*_+:/><";

let all = uc + lc + n + sc;
let length = 14;

function create_password() {
  let p = "";
  p += uc[Math.floor(Math.random() * uc.length)];
  p += lc[Math.floor(Math.random() * lc.length)];
  p += n[Math.floor(Math.random() * n.length)];
  p += sc[Math.floor(Math.random() * sc.length)];

  while (length > p.length) {
    p += all[Math.floor(Math.random() * all.length)];
  }

  // for(let i=p.length;i<length;i++){
  //   p+=all[Math.floor(Math.random()*all.length)]
  // }

  password.value = p;
  h1.innerText = `Password generated succesfully!!`;
  pas.innerText = `Password: ${password.value}`;
}


