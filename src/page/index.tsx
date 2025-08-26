import { useState, type FormEvent } from 'react';
import axios from 'axios';


interface FormData {
    name: string;
    email: string;
    school: string;
    class: string;
    session: string;
    college: string;
    subject: string;
    rollno: string;
}

const StudentForm: React.FC = () => {
    const [formData, setFormData] = useState<FormData>({
        name: '',
        email: '',
        school: '',
        class: '',
        session: '',
        college: '',
        subject: '',
        rollno: ''
    });

    const handleChange = (e: FormEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.currentTarget.name]: e.currentTarget.value });
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        const student = await axios.post("http://localhost:3000/student/create", formData);
        console.log(student.data);
       
        // setFormData({
        //     name: '', email: '', school: '', class: '',
        //     session: '', college: '', subject: '', rollno: ''
        // });
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center py-6">
            <div className="max-w-2xl w-full mx-auto p-6 bg-white rounded-lg shadow-md">
                <h2 className="text-2xl font-bold mb-4 text-center">Student Registration Form</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.keys(formData).map((key) => (
                        <div key={key} className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 capitalize">{key}</label>
                            <input
                                type={key === 'email' ? 'email' : 'text'}
                                name={key}
                                value={formData[key as keyof FormData]}
                                onChange={handleChange}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                                required={key === 'email' || key === 'name'}
                            />
                        </div>
                    ))}
                </div>
                <button
                    onClick={handleSubmit}
                    className="mt-4 w-full bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
                >
                    Submit
                </button>
            </div>
        </div>
    );
};

export default StudentForm;