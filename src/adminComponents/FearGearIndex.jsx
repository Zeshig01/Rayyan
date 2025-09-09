import React, { useEffect, useState } from 'react';
import axios from 'axios';

const FearGearIndex = () => {
    const [indexData, setIndexData] = useState({
        index_value: null,
        index_label: null,
        last_updated: null
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const bearerToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzQyMjgwOTQ0LCJpYXQiOjE3NDIyNzczNDQsImp0aSI6ImQyYTgzN2U2Nzk4YTQ3MzI4NWMyYTUyMmE0Y2I2MWJlIiwidXNlcl9pZCI6MX0.AmkqUGK_7qTNiLazEsiy_UYX8rnsNhW88_lXzAlN2sw";

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get('http://127.0.0.1:8000/fg_chart/', {
                    headers: {
                        'Authorization': `Bearer ${bearerToken}`
                    }
                });

                // Assuming the API response has the structure you provided
                setIndexData({
                    index_value: response.data.index_value,
                    index_label: response.data.index_label,
                    last_updated: response.data.last_updated
                });
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div>
            <h1>Bitcoin Fear and Greed Index</h1>
            <p>Last Updated: {indexData.last_updated}</p>
            <p>Index Value: {indexData.index_value}</p>
            <p>Index Label: {indexData.index_label}</p>
        </div>
    );
};

export default FearGearIndex;