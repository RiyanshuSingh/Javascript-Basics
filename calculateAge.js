function calculateAge(dobString) {
  // Convert given DOB string into Date object
  let dob = new Date(dobString);
  let today = new Date();

  // Difference in years
  let age = today.getFullYear() - dob.getFullYear();

  // Adjust if birthday hasn’t come yet this year
  let m = today.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
    age--;
  }

  return age;
}

// Example: My DOB (10 Oct 2002)
console.log(calculateAge("2002-10-10")); 
