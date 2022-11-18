export default function columnValidation(columnNames) {
    let correctColumns = [];
    let wrongColumns = [];
    const setColumns = [
        "SetYear", 
        "SetName", 
        "Sport", 
        "CardNumber", 
        "DefaultDescription", 
        "TeamName", 
        "Type", 
        "Brand", 
        "Manufacturer",
        "MGDescription",
        "BKDescription",
        "OtherAttributes",
        "Serialnum",
        "PrintRun",
        "RC",
        "Autograph",
        "Memorabilia",
        "Genre",
        "Property",
        "Character",
        "SetType",
        "Flags",
        "Factor",
        "SourceSet",
        "Notes",
        "Player",
        "Serial",
        "Seeding",
        "SetFactor"
    ]
    for (let i = 0; i < columnNames.length; i++) {
        if(setColumns.includes(columnNames[i])) {
            correctColumns.push(columnNames[i])
        } else {
            wrongColumns.push(columnNames[i])
        }
    }
    if (correctColumns.length === 29 && !wrongColumns.length) {
        return {
            status: true
            }
    }
    if (wrongColumns.length) {
        return {
            status: false,
            reason:`Wrong column${wrongColumns.length > 1 ? "s" : ""} ${wrongColumns.join(', ')}`
        }
    }
    if (correctColumns.length < 9) {
        let missedColumns = [...setColumns];
        for (let i = 0; i < correctColumns.length; i++) {
            if(setColumns.includes(correctColumns[i])) {
                const index = missedColumns.indexOf(correctColumns[i]);
                    if (index > -1) { 
                    missedColumns.splice(index, 1); 
                    }
            } 
        }
        return {
            status: false,
            reason: `Must include column${missedColumns.length > 1 ? "s" : ""} ${missedColumns.join(', ')}`
        }
    }
}