function fun1()
{
    var a= 100;
    function func2(){
        console.log(a);
    }
    a=200
    return func2;
  // func2()
}
var d = fun1();
console.log(d);
d();
const id = Symbol("id")
const id2 = Symbol("id")
