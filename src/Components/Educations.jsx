import React from 'react';

const Educations = () => {
    return (
        <div className="mt-8">
            <h1 className="font-bold text-green-400 text-3xl text-center mb-6">___Educations___</h1>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 text-center gap-6 font-bold mt-4">
                {/* BA(Hons) */}
                <div className="p-6 border-2 border-blue-500 rounded-lg bg-black shadow hover:shadow-lg transition">
                    <h1 className="text-xl text-green-400 mb-1">BA(Hons's)</h1>
                    <p className="text-gray-600">National University</p>
                    <p className="text-gray-500 mb-2">4th year (running)</p>
                    <div>
                        <p className="text-gray-700">Focused on full-stack development and database management projects.</p>
                    </div>
                </div>

                {/* HSC */}
                <div className="p-6 border-2 border-blue-500 rounded-lg bg-black shadow hover:shadow-lg transition">
                    <h1 className="text-xl text-green-400 mb-1">HSC</h1>
                    <p className="text-gray-600">Hajera Taju Degree College</p>
                    <p className="text-gray-500 mb-2">GPA 5.00</p>
                    <div>
                        <p className="text-gray-700">Completed Higher Secondary Certificate with excellence in science subjects.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Educations;