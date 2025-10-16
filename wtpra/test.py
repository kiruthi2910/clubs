import time
import unittest
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

class EmployeeManagementTests(unittest.TestCase):

    @classmethod
    def setUpClass(cls):
        # Initialize Chrome WebDriver
        cls.driver = webdriver.Chrome()
        cls.driver.get("http://127.0.0.1:5500/index.html")  # Path to your running index.html
        cls.driver.maximize_window()
        time.sleep(3)  # wait for page to fully load

    def test_add_employee(self):
        driver = self.driver

        # Fill input fields
        driver.find_element(By.CSS_SELECTOR, "input[placeholder='Name']").send_keys("Alice")
        driver.find_element(By.CSS_SELECTOR, "input[placeholder='Role']").send_keys("Tester")
        driver.find_element(By.CSS_SELECTOR, "input[placeholder='Department']").send_keys("QA")
        driver.find_element(By.CSS_SELECTOR, "input[placeholder='Salary']").send_keys("40000")

        # Click Add Employee
        driver.find_element(By.XPATH, "//button[text()='Add Employee']").click()

        # Wait for new employee to appear in the list
        WebDriverWait(driver, 10).until(
            EC.presence_of_element_located((By.XPATH, "//li[contains(text(), 'Alice')]"))
        )

        # Verify the added employee text
        text = driver.find_element(By.XPATH, "//li[contains(text(), 'Alice')]").text
        self.assertIn("Alice", text)

    def test_delete_employee(self):
        driver = self.driver

        # Find Delete button for Alice
        delete_button = driver.find_element(By.XPATH, "//li[contains(text(), 'Alice')]//button[text()='Delete']")
        delete_button.click()

        time.sleep(2)  # allow DOM update

        # Verify Alice is deleted
        items = driver.find_elements(By.XPATH, "//li[contains(text(), 'Alice')]")
        self.assertEqual(len(items), 0)

    @classmethod
    def tearDownClass(cls):
        cls.driver.quit()

if __name__ == "__main__":
    unittest.main()
