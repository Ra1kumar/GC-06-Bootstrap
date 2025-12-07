// Sample Input (you can replace with prompt)
let input = "Lionel_Messi Cristiano_Ronaldo Luis_Suarez";

// Split names by space
let employees = input.split(" ");

// Output span target
let out = document.getElementById("solution");

// Function to capitalize first letter
function cap(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Function to generate email, username, password
function createDetails(first, last) {
    let email = `${first.toLowerCase()}.${last.toLowerCase()}@abc.com`;
    let username = `${first.toLowerCase()}${cap(last.toLowerCase())}`;
    let password = `${last.toLowerCase()}#${cap(first.toLowerCase())}`;

    return { email, username, password };
}

// Building final HTML output
let final = "";

employees.forEach(emp => {
    // Split first_name and last_name
    let [first, last] = emp.split("_");

    // Generate login details
    let details = createDetails(first, last);

    // Build block exactly like sample output
    final += `
${first} ${last}
${details.email}
${first.toLowerCase()}${last}
${last}${first}

<br>
`;
});

// Put inside the span
out.innerHTML = `<pre>${final}</pre>`;
