#include <iostream>
#include <string>
using namespace std;

// Student class with 3 data members (objects)
class Student {
private:
    string name;      // Object 1: Student name
    int rollNumber;   // Object 2: Roll number
    float marks;      // Object 3: Marks

public:
    // Constructor to initialize student data
    Student(string n = "", int roll = 0, float m = 0.0) {
        name = n;
        rollNumber = roll;
        marks = m;
    }

    // Setter methods
    void setData(string n, int roll, float m) {
        name = n;
        rollNumber = roll;
        marks = m;
    }

    // Getter methods
    string getName() { return name; }
    int getRollNumber() { return rollNumber; }
    float getMarks() { return marks; }

    // Display student information
    void display() {
        cout << "Roll Number: " << rollNumber 
             << " | Name: " << name 
             << " | Marks: " << marks << endl;
    }
};

int main() {
    // Creating 10 student objects
    Student students[10];

    // Setting data for all 10 students
    students[0].setData("Rahul", 1, 85.5);
    students[1].setData("Priya", 2, 92.0);
    students[2].setData("Amit", 3, 78.5);
    students[3].setData("Sneha", 4, 88.0);
    students[4].setData("Vikram", 5, 91.5);
    students[5].setData("Anjali", 6, 87.0);
    students[6].setData("Rohan", 7, 82.5);
    students[7].setData("Pooja", 8, 94.0);
    students[8].setData("Karan", 9, 76.5);
    students[9].setData("Neha", 10, 89.0);

    // Display all 10 students
    cout << "\n========== Class Students Information ==========\n" << endl;
    cout << "Total Students: 10\n" << endl;
    
    for (int i = 0; i < 10; i++) {
        cout << "Student " << (i + 1) << " - ";
        students[i].display();
    }

    cout << "\n================================================\n" << endl;

    return 0;
}
