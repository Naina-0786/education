import React, { use, useEffect, useState } from 'react';
import axios from 'axios';

// Define interface for course data
interface Course {
    id: number;
    title: string;
    teacher: string;
    enrolled: number;
}

// Sidebar Component
const Sidebar: React.FC = () => {
    const [isOpen, setIsOpen] = useState<boolean>(true);

    return (
        <div className={`${isOpen ? 'w-72' : 'w-20'
            } bg-indigo-900 text-white h-screen transition-all duration-300 ease-in-out fixed`}>
            <div className="p-5 flex items-center justify-between">
                {isOpen && <h2 className="text-xl font-bold">EduAdmin</h2>}
                <button
                    className="text-white focus:outline-none"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                            d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                    </svg>
                </button>
            </div>
            <nav className="mt-6">
                <ul>
                    <li className="px-4 py-3 hover:bg-indigo-700">
                        <a href="#" className="flex items-center">
                            <svg className="h-5 w-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2M9 19" />
                            </svg>
                            {isOpen && <span>Dashboard</span>}
                        </a>
                    </li>
                    <li className="px-4 py-3 hover:bg-indigo-700">
                        <a href="#" className="flex items-center">
                            <svg className="h-5 w-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 1.857a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            {isOpen && <span>Teachers</span>}
                        </a>
                    </li>
                    <li className="px-4 py-3 hover:bg-indigo-700">
                        <a href="#" className="flex items-center">
                            <svg className="h-5 w-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                            </svg>
                            {isOpen && <span>Courses</span>}
                        </a>
                    </li>
                </ul>
            </nav>
        </div>
    );
};

interface studentType {
    id: string;
    name: string
    email: string
    school: string
    class: string
    session: string
    college: string
    rollno: string;
}

// Course Management Component
const CourseManagement: React.FC = () => {
    const [courses, setCourses] = useState<Course[]>([
        { id: 1, title: 'Calculus I', teacher: 'Dr. Adams', enrolled: 25 },
        { id: 2, title: 'Physics 101', teacher: 'Prof. Brown', enrolled: 30 },
        { id: 3, title: 'Literature', teacher: 'Ms. Carter', enrolled: 20 },
    ]);

    const [student, setStudent] = useState<studentType[]>([])

    const kite = async () => {
        const root = await axios.get("http://localhost:3000/students/all");
        console.log(root.data.data);
        setStudent(root.data.data)

    }
    const handleDelete = async (id: string) => {
        const roots = await axios.delete(`http://localhost:3000/student/${id}`);
        console.log(roots.data);


    }   
    useEffect(() => {
        kite();
    }, []);

    return (
        <div className="p-8">
            <h2 className="text-2xl font-bold mb-5 text-gray-800">Course Management</h2>
            <div className="bg-white shadow-lg rounded-lg overflow-hidden">
                <table className="min-w-full divide-y divide-gray-300">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="px-6 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">NAME</th>
                            <th className="px-6 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">EMAIL</th>
                            <th className="px-6 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">SCHOOL</th>
                            <th className="px-6 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">CLASS</th>
                            <th className="px-6 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">SESSION</th>
                            <th className="px-6 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">COLLEGE</th>
                            <th className="px-6 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">ROOLNO</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-300">
                        {student.map((course) => (
                            <tr key={course.id}>
                                <td className="px-6 py-4 whitespace-nowrap text-gray-700">{course.name}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-gray-700">{course.email}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-gray-700">{course.school}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-gray-700">{course.class}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-gray-700">{course.session}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-gray-700">{course.college}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-gray-700">{course.rollno}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <button className="text-indigo-600 hover:text-indigo-900 mr-4">Edit</button>
                                    <button className="text-red-600 hover:text-red-900" onClick={() => handleDelete(course.id)}>Delete</button>

                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

// Main Dashboard Component
export const Dashboard: React.FC = () => {



    return (
        <div className="flex min-h-screen bg-gray-50">
            <Sidebar />
            <div className="flex-1 ml-20 md:ml-72 transition-all duration-300">
                <div className="p-8">
                    <h1 className="text-3xl font-bold mb-8 text-gray-800">Education Admin Dashboard</h1>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                            <h3 className="text-lg font-semibold text-gray-700">NAME</h3>
                            <p className="text-3xl font-bold text-indigo-600">24</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                            <h3 className="text-lg font-semibold text-gray-700">EMAIL</h3>
                            <p className="text-3xl font-bold text-indigo-600">15</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                            <h3 className="text-lg font-semibold text-gray-700">SCHOOL</h3>
                            <p className="text-3xl font-bold text-indigo-600">180</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                            <h3 className="text-lg font-semibold text-gray-700">CLASS</h3>
                            <p className="text-3xl font-bold text-indigo-600">10</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                            <h3 className="text-lg font-semibold text-gray-700">SESSION</h3>
                            <p className="text-3xl font-bold text-indigo-600">180</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                            <h3 className="text-lg font-semibold text-gray-700">COLLEGE</h3>
                            <p className="text-3xl font-bold text-indigo-600">180</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                            <h3 className="text-lg font-semibold text-gray-700">ROLLNO</h3>
                            <p className="text-3xl font-bold text-indigo-600">180</p>
                        </div>
                    </div>
                    <CourseManagement />
                </div>
            </div>
        </div>
    );
};

