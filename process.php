
<?php

if($_SERVER["REQUEST_METHOD"] == "POST"){
    $name = htmlspecialchars( $_POST["name"]);
    $email = htmlspecialchars( $_POST["email"]);
    $longMsg = htmlspecialchars($_POST["longMsg"]);
     if(empty($name)){
        exit();
         header("Location: index.html");
     }
    echo "These are the data, that the user submitted:";
    echo "<br>";
    echo $name;
    echo "<br>";
    echo $email;
    echo "<br>";
    echo $longMsg;

    header("Location: index.html");
} else {
     header("Location: index.html");
}
 