<?php
// DB credentials
$host = "localhost";
$db = "Skyline_Leads_db";
$user = "root";
$pass = "";
echo "Connecting to database...";

// Mail config
$to = "g.s.dadanoor@gmail.com"; // Change this to business owner email
echo "Mail will be sent to: $to\n";
// Connect to MySQL
$conn = new mysqli($host, $user, $pass, $db);
if ($conn->connect_error) die("Connection failed: " . $conn->connect_error);
  echo "Connected successfully!\n";
// Sanitize input
function clean($data) {
  return htmlspecialchars(stripslashes(trim($data)));
 echo "Input sanitized successfully!\n";
}

// Get form data
$firstName = clean($_POST['firstName'] ?? '');
$lastName  = clean($_POST['lastName'] ?? '');
$email     = clean($_POST['email'] ?? '');
$phone     = clean($_POST['phone'] ?? '');
$project   = clean($_POST['projectType'] ?? '');
$message   = clean($_POST['message'] ?? '');
echo "Form data received successfully!\n $firstName $lastName $email $phone $project $message";
// Validate
if (!$firstName || !$lastName || !$email || !$project || !$message|| !$phone) {
  die("Please fill all required fields.");echo "Validation failed: Required fields are missing.\n";
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
  die("Invalid email address.");echo "Validation failed: Invalid email address.\n"; 
}

// Insert into DB
$stmt = $conn->prepare("INSERT INTO inquiries (first_name, last_name, email, phone, project_type, message) VALUES (?, ?, ?, ?, ?, ?)");
$stmt->bind_param("ssssss", $firstName, $lastName, $email, $phone, $project, $message);
$stmt->execute();
$stmt->close();
echo "Data inserted into database successfully!\n";

// Email to owner
$subject = "New Inquiry from Website";
$body = "
You’ve received a new message:

Name: $firstName $lastName
Email: $email
Phone: $phone
Project Type: $project
Message:
$message
";

$headers = "From: no-reply@yourdomain.com\r\nReply-To: $email\r\n";
mail($to, $subject, $body, $headers);
echo "Email sent to business owner successfully!\n";

// Redirect or thank user
echo "Message sent successfully!";  
?>
