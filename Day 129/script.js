// მოიყვანეთ ორ ორი მაგალითი სიის თითოეულ
// მეთოდებზე(ფუნქციებთან ერთად,
// გამოიძახეთ ფუნქცია ყველა დავალებაზე სხვადასხვა
// არგუმენტებით რაზეც დღეს ვისაუ
const one = (list) =>{
    return list.pop

}

console.log(one([45,"ff",47]))
console.log(one([345345345,6456,"gggdgfhj"]))

const two = (list) =>{
    return list.pop

}

console.log(two([45,99,98]))
console.log(two([6456,"gggdgfhj"]))
// ================================================================================================================
const one2 = (list,object) =>{
    return list.push(object)

}

console.log(one2([45,"ff",47],84))
console.log(one2([345345345,6456,"gogrichi"]))

const one22 = (list,object) =>{
    return list.push(object)

}

console.log(one22([45,"ff"],93))
console.log(one22([345345345,6456,true]))

// ================================================================================================================
const one21 = (list,object) =>{
    return list.unshift(object)

}

console.log(one21([45,"ff"],93))
console.log(one21([345345345,6456,true]))

const one212 = (list,object) =>{
    return list.unshift(object)

}

console.log(one212([45,"ff"],45))
console.log(one212([345345345,6456,false]))

// =================================================================================================================
const one11 = (list) =>{
    return list.shift()

}

console.log(one212([90,"ff","dfgdfg"]))
console.log(one212([true,45,66]))


const one11 = (list) =>{
    return list.shift()

}

console.log(one212([90,"ff"]))
console.log(one212([true,45,66]))

// ==================================================================================================================
const t2 = (list) => {
    let  = list.join("#")
    return list
}

console.log(t2(["merab", "machine", "dvalishvili"]))
console.log(t2(["varnica", "shin"]))

const funct = (list) => {
    let sia = list.join("#")
    return sia
}

console.log(funct(["me", "var", "shen"]))
console.log(funct(["var", "shen"]))
// ==================================
const words=(text)=>{
    let ll = text.slice(" ")
    return ll
}

console.log(words("gamarjoba me var globglobgabgalab the shwabldabldidabalal"))

const words=(text)=>{
    let ll = text.slice(1,2)
    return ll
}

console.log(words(["me", "var", "shen"]))
// =============================


console.log(words("gamarjoba me var globglobgabgalab the shwabldabldidabalal"))

const words=(text)=>{
    let ll = text.splice(1,2)
    return ll
}

console.log(words(["me", "var", "shen","ara"]))

const words=(textxt)=>{
    let ll = text.splice(1,2,"ololololo")
    return ll
}

console.log(words(["me", "var", "shen","ara"]))

// ================================================

const words=(text)=>{
    let ll = text.toSpliced(1,2)
    return ll
}

console.log(words(["me", "var", "shen","ara"]))

const words=(textxt)=>{
    let ll = text.toSpliced(1,2,"ololololo")
    return ll
}

console.log(words(["me", "var", "shen","ara"]))

// =================================================================

const words=(text)=>{
    let ll = ["46456456",46456456]
    return ll.includes(text)
}

console.log(words("ara"))

const words=(text)=>{
    let ll = ["466",466]
    return ll.includes(text)
}

console.log(words("ara"))

// ============================================================

const words=(text)=>{
    let ll = ["46456456",46456456]
    return ll.concat(text)
}

console.log(words(["asdfb",9098,"koko"]))

const words=(text)=>{
    let ll = ["baroon",4]
    return ll.concat(text)
}

console.log(words(["afb",98,"ko"]))