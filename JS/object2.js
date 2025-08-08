var emp={
    'eid':111,
    'ename':'aaa',
    'details':function(){
        console.log('hello '+this.ename)
    }
}

console.log(emp)
emp.details();