const calculateAge2 = (birthDate: string): number => {
    const birth: Date = new Date(birthDate);

    if (isNaN(birth.getTime())) {
        throw new Error('Fecha de nacimiento no válida. Use AAAA-MM-DD.');
    }
    const today: Date = new Date();

    if (birth > today) {
        throw new Error('La fecha de nacimiento no puede ser en el futuro.');
    }

    const yearDifference: number = today.getFullYear() - birth.getFullYear();
    const hasHadBirthday: boolean = today.getMonth() > birth.getMonth() ||
        (today.getMonth() === birth.getMonth() && today.getDate() >= birth.getDate());

        return hasHadBirthday ? yearDifference : yearDifference - 1;
}

//prueba
const birthDate: string = '2000-05-15';
const age: number = calculateAge2(birthDate);
console.log(`La edad de una persona nacida el ${birthDate} es: ${age} años.`);



