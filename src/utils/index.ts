import { jsNumberForAddress } from "react-jazzicon";

interface saveToFileProps {
	jsonData: any
	fileName: string
}

const saveToFile = ({ jsonData, fileName }: saveToFileProps) => {
	// Create a Blob containing the JSON data
	const blob = new Blob([JSON.stringify(jsonData)], { type: 'application/json' });

	// Create a download link
	const downloadLink = document.createElement('a');
	downloadLink.href = window.URL.createObjectURL(blob);
	downloadLink.download = fileName + '.json';

	// Trigger the download
	document.body.appendChild(downloadLink);
	downloadLink.click();

	// Clean up
	document.body.removeChild(downloadLink);
}


const displayString = (data: any) => {
	return JSON.stringify(data);
}

const getSeed = (address: string) => {
	return jsNumberForAddress(address);
}

const textEllipsis = (text: string, start: number = 5, end: number = 5) => {
	if (text.length > (start + end)) {
		return `${text.slice(0, start)}...${text.slice(-1 * end)}`
	}

	return text;
}

export { saveToFile, getSeed, textEllipsis, displayString };
