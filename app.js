var calculateAge = function (dateBirth) {
    var today = new Date();
    var birthDate = new Date(dateBirth);
    if (isNaN(birthDate.getTime())) {
        throw new Error("formato de fecha invalido. Use AAAA-MM-DD.");
    }
    var age = today.getFullYear() - birthDate.getFullYear();
    var month = today.getMonth() - birthDate.getMonth();
    if (month < 0 || (month === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    return age;
};
//prueba
var day = "2002-07-26";
try {
    var calculatedAge = calculateAge(day);
    console.log('La edad es: ${calculatedAge} años');
}
catch (error) {
    console.error(error);
}
