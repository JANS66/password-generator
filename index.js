const fields = {
    entropy: document.querySelector(`#entropy`),
    strength: document.querySelector('#strength'),
    passwordOutput: document.querySelector(`#password-output`)
}

// Calculates the estimated entropy (in bits) of a password
const calculateEntropy = (password, pool) => {
    if (!password || !pool || pool.length === 0) return 0
    
    const poolSize = pool.length
    // Calculate estimated password entropy in bits
    // entropy = length of password * log2(possible characters per position)
    const entropy = password.length * Math.log2(poolSize)
    // Rounds the calculated entropy value to two decimal places
    return Math.round(entropy * 100) / 100
}

// Updates the entropy display in the UI
const renderEntropy = (password, pool) => {
    const entropy = calculateEntropy(password, pool)
    fields.entropy.textContent = `Entropy: ${entropy} bits`
}

// Determines password strength based on entropy
const calculateStrength = (password, pool) => {
    const entropy = calculateEntropy(password, pool)
    if (entropy < 28) return 'Weak'
    else if (entropy < 36) return 'Medium'
    else return 'Strong'
}

// Updates the password strength display in the UI
const renderStrength = (password, pool) => {
    let strength = calculateStrength(password, pool)
    fields.strength.textContent = `Password strength: ${strength}`
}

// Allows the user to download the generated password as a .txt file
const downloadPassword = () => {
    const password = fields.passwordOutput.value
    
    if (!password) {
        alert(`No password to download!`)
        return
    }
    
    // Create a plain text Blob containing the password
    // This can be used to download the password as a .txt file
    const blob = new Blob([password], {type: `text/plain`})
    
    const a = document.createElement(`a`)
    // Create a temporary URL for the blob and assign it to the link
    // Clicking the link will download the blob as a file
    a.href = URL.createObjectURL(blob)
    // Set the filename for the download
    // Clicking the link will save the blob from memory as "password.txt"
    a.download = `password.txt`
    document.body.appendChild(a) // append it to the DOM
    a.click() // trigger the download
    document.body.removeChild(a) // clean up
}

const downloadButton = document.querySelector(`#download-button`)
downloadButton.addEventListener(`click`, downloadPassword)

// Copies the password to the clipboard
const copyPassword = () => {
    const password = fields.passwordOutput.value
    
    if (!password) {
        alert(`No password to copy!`)
        return
    }
    
    navigator.clipboard.writeText(password)
        .then(() => {
            alert(`Password copied to clipboard!`)
        })
        .catch(error => {
            console.error(`Failed to copy: `, error)
        })
}

const copyButton = document.querySelector(`#copy-button`)
copyButton.addEventListener(`click`, copyPassword)

// Wrapped in an arrow function so addEventListener gets a function reference
document.querySelector(`#password-form`).addEventListener(`reset`, () => document.querySelector(`#password-output`).value = ``)

const renderPassword = password => fields.passwordOutput.value = password

// Generates a password of specified length using the given character pool
const fillPassword = (maxLength, pool) => {
    if (!pool || pool.length === 0) return ``
    
    let password = ``
    const poolLength = pool.length
    
    for (let index = 0; index < maxLength; index++) {
        // Generates a cryptographically secure random 32-bit integer,
        // then uses the modulo operator (%) to scale it to a valid
        // index between 0 and poolLength - 1.
        const randomIndex = crypto.getRandomValues(new Uint32Array(1))[0] % poolLength
        password += pool[randomIndex]
    }
    
    return password
}

// Filters pool to avoid duplicate characters if option is enabled
const avoidDuplicatesHandler = (pool, avoidDuplicates, maxLength) => {
    if (!avoidDuplicates) return pool
    
    const uniquePool = [...new Set(pool)]
    
    if (maxLength > uniquePool.length) {
        alert(`Cannot generate password: maxLength (${maxLength}) exceeds number of unique characters available (${uniquePool.length})`)
        return null
    }
    
    return uniquePool
}

// Generates the character pool based on user-selected rules
const generatePool = ruleset => {
    const sets = {
        lowercase: 'abcdefghijklmnopqrstuvwxyz',
        uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
        numbers: '0123456789',
        symbols: '!@#$%^&*_-+=?'
    }

    const similar = new Set(['i', 'l', '1', 'O', '0'])
    const ambiguous = new Set(['{', '}', '[', ']', '(', ')', '/', '\\', '\'', '"', '`', '~', ',', ';', ':', '.', '<', '>'])

    let pool = ``

    if (ruleset.lowercase) pool += sets.lowercase
    if (ruleset.uppercase) pool += sets.uppercase
    if (ruleset.numbers) pool += sets.numbers
    if (ruleset.symbols) pool += sets.symbols

    // Convert the string pool into an array of unique characters
    let poolArray = [...new Set(pool.split(''))]

    // Bracket notation is used because the key contains a hyphen (-)
    if (ruleset['exclude-similar']) {
        // Remove characters from poolArray that are in the 'similar' set
        // (keeps only characters that are NOT similar-looking)
        poolArray = poolArray.filter(character => !similar.has(character))
    }
    
    if (ruleset['exclude-ambiguous']) {
        poolArray = poolArray.filter(character => !ambiguous.has(character))
    }
    
    return poolArray
}

// Generates a password according to user-selected rules
const generatePassword = ruleset => {
    let maxLength = Number(ruleset.length)
    let avoidDuplicates = ruleset['avoid-duplicates']
    
    let pool = generatePool(ruleset)
    
    pool = avoidDuplicatesHandler(pool, avoidDuplicates, maxLength)
    if (!pool) return
    
    let password = fillPassword(maxLength, pool)
    renderPassword(password)
    renderStrength(password, pool)
    renderEntropy(password, pool)
}

// Parses form inputs into a ruleset object
const form = document.querySelector(`#password-form`)
const parseForm = () => {
    const formData = new FormData(form)
    const ruleset = Object.fromEntries(formData.entries())
    generatePassword(ruleset)
}

const generateButton = document.querySelector(`#generate-button`)
generateButton.addEventListener(`click`, parseForm)