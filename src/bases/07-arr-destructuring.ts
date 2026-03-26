const useState = (
	getState: string,
	setState = (setValue: string) => {
		console.log(setValue);
	},
) => {
	return [getState, setState] as const;
};

const [name, setname] = useState("goku");
console.log(name);
setname("vegeta");
