from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.common.by import By
from webdriver_manager.chrome import ChromeDriverManager
import time

# Automatically install and use the right ChromeDriver
service = Service(ChromeDriverManager().install())
driver = webdriver.Chrome(service=service)

try:
    driver.get("http://localhost:3000")
    driver.maximize_window()
    time.sleep(3)  # Wait for AngularJS app to load

    # ✅ Title check
    assert "Student Marks Dashboard" in driver.title
    print("✅ Title OK")

    # ✅ Check if table is visible
    table = driver.find_element(By.TAG_NAME, "table")
    assert table.is_displayed()
    print("✅ Table visible")

    # ✅ Add new student
    name_input = driver.find_element(By.XPATH, "//input[@placeholder='Name']")
    roll_input = driver.find_element(By.XPATH, "//input[@placeholder='Roll No']")
    marks_input = driver.find_element(By.XPATH, "//input[@placeholder='Marks']")
    submit_btn = driver.find_element(By.XPATH, "//button[text()='Add Student']")

    name_input.clear()
    roll_input.clear()
    marks_input.clear()

    name_input.send_keys("TestUser")
    roll_input.send_keys("99")
    marks_input.send_keys("88")
    submit_btn.click()

    time.sleep(3)  # wait for the table to refresh after adding

    # ✅ Verify student appeared in table
    rows = driver.find_elements(By.XPATH, "//tbody/tr")
    found = any("TestUser" in row.text for row in rows)
    assert found, "❌ TestUser not found in table"
    print("✅ Student successfully added and displayed")

finally:
    driver.quit()
    print("✅ Test completed and browser closed.")
