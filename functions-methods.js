// Je gaat functies schrijven die we kunnen hergebruiken om sommige emailadressen te checken. Nu zul je gaan merken hoe handig functies kunnen zijn!
// Je zult hier methoden van het String Object voor nodig hebben, dus pak de paragraaf op EdHub over het String Object er even bij.


/* Opdracht  1 */
// Schrijf een functie genaamd getEmailDomain, die een emailadres verwacht en de domeinnaam teruggeeft. Een domeinnaam is hetgeen dat na het @ in het adres staat
// ---- Verwachte uitkomsten:
// getEmailDomain("n.eeken@novi-education.nl") geeft novi-education.nl
// getEmailDomain("t.mellink@novi.nl") geeft novi.nl
// getEmailDomain("a.wiersma@outlook.com") geeft outlook.com

function getEmailDomain(mailAddress) {

    //check if mailAddress is a string
    if (typeof mailAddress !== "string") {
        console.log("Not a string. Nothing to process.");
        return; }
    //check if mailAddress contains "@"
    if (!mailAddress.includes("@")) {
        console.log("Not an email address. Nothing to process.");
        return; }
    //cleanup string
    const cleaned = mailAddress.trim();
    //isolate domain by taking only the 2nd from  listed output of split function, with "@" as the split
    const Domain = cleaned.split('@')[1]
    console.log(Domain)
}
getEmailDomain("n.eeken@novi-education.nl")
getEmailDomain("t.mellink@novi.nl")
getEmailDomain("a.wiersma@outlook.com")


/* Opdracht  2 */
// Schrijf een functie genaamd typeOfEmail, die een emailadres verwacht. De functie checkt of het emailadres een novi domein heeft (medewerker), een novi-education domein (student), of extern domein (zoals gmail of outlook)
// ---- Verwachte uitkomsten:
// typeOfEmail("n.eeken@novi-education.nl") geeft "Student"
// typeOfEmail("t.mellink@novi.nl") geeft geeft "Medewerker"
// typeOfEmail("novi.nlaapjesk@outlook.com") geeft geeft "Extern" <-- deze moet het ook doen!
// typeOfEmail("a.wiersma@outlook.com") geeft "Extern"

function getEmailType(mailAddress) {

    //check if mailAddress is a string
    if (typeof mailAddress !== "string") {
        console.log("Not a string. Nothing to process.");
        return; }
    //check if mailAddress contains "@"
    if (!mailAddress.includes("@")) {
        console.log("Not an email address. Nothing to process.");
        return; }
    //cleanup string
    const cleaned = mailAddress.trim();
    //isolate domain by taking only the 2nd from  listed output of split function, with "@" as the split
    const Domain = cleaned.split('@')[1]
    //console.log(Domain)
    //evaluate Domain
    if (Domain.includes("novi-education.nl")) {
        console.log("Student: " + mailAddress);}
    else if (Domain.includes("novi.nl")) {
        console.log("Medewerker: " + mailAddress);}
    else {console.log("Extern: " + mailAddress);}
}
getEmailType("n.eeken@novi-education.nl")
getEmailType("t.mellink@novi.nl")
getEmailType("a.wiersma@outlook.com")

/* Opdracht  3 */
// Schrijf een functie genaamd checkEmailValidity, die een emailadres verwacht en checkt of het emailadres valide is. De functie returned true of false, afhankelijk van de uitkomst.
// Een emailadres is valide wanneer:
// * Er een @ in voorkomt
// * Er géén , in voorkomt
// * Er géén . in voorkomt als allerlaatste karakter (dus hotmail.com is valide, net als outlook.nl, maar outlooknl. niet)
// ---- Verwachte uitkomsten:
// checkEmailValidity("n.eeken@novi.nl") geeft true - want @ en punt op de juiste plek
// checkEmailValidity("tessmellink@novi.nl") geeft true - want @ en punt op de juiste plek
// checkEmailValidity("n.eekenanovi.nl") geeft false - want geen @
// checkEmailValidity("n.eeken@novinl.") geeft false - want de punt mag niet als laatst
// checkEmailValidity("tessmellink@novi,nl") geeft false - want er staat een komma in

function checkEmailValidity(mailAddress) {

    //check if mailAddress is a string
    if (typeof mailAddress !== "string") {
        console.log(mailAddress + " False. Not a string. Nothing to process.");
        return; }
    //check if mailAddress contains "@"
    if (!mailAddress.includes("@")) {
        console.log(mailAddress + " False. Has no '@'. Nothing to process.");
        return; }
    //check if mailAddress contains ","
    if (mailAddress.includes(",")) {
        console.log(mailAddress + " False. Includes a ','. Nothing to process.");
        return; }
    //check if mailAddress ends with "."
    if (mailAddress.charAt(mailAddress.length - 1) === ".") {
        console.log(mailAddress + " False. Ends with a '.'. Nothing to process.");
        return; }
    else {console.log(mailAddress + "True, address in order")}
}
checkEmailValidity("n.eeken@novi.nl")
checkEmailValidity("tessmellink@novi.nl")
checkEmailValidity("n.eekenanovi.nl")
checkEmailValidity("n.eeken@novinl.")
checkEmailValidity("tessmellink@novi,nl")
