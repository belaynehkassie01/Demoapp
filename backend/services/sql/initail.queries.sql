--customer table name is employee_test
CREATE TABLE 'employee_test' (
    'id' INT AUTO_INCREMENT PRIMARY KEY,
    'name' VARCHAR(255) NOT NULL,
    'email' VARCHAR(255) NOT NULL,
    'password' VARCHAR(255) NOT NULL,
    PRIMARY KEY (id),
    UNIQUE (email)
)ENGINE=InnoDB