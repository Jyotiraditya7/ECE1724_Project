import { useEffect, useState } from 'react';

// Created based on https://shaxadd.medium.com/effortless-real-time-updates-in-react-with-server-sent-events-a-step-by-step-guide-using-node-js-52ecff6d828e
function useSSE(url: string) {
	const [sse_data, setData] = useState(null);
	const [sse_err, setErr] = useState(null);

	useEffect(() => {
		// Connect
		const eventSource = new EventSource(url);

		// Handle data and errors
		eventSource.onmessage = (event) => {
			//const newData = JSON.parse(event.data);
			setData(event.data);
		};
		eventSource.onerror = () => {
			setErr("Connection Lost. Attempting to reconnect");
			console.log("Connection Lost. Attempting to reconnect");
			eventSource.close();
		};

		// Unmount cleanup
		return () => eventSource.close();
	}, [url]);

	return {sse_data, sse_err};
}

export default useSSE;
