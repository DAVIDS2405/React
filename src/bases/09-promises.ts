const newPromise = new Promise<number>((resolve, reject) => {
	setTimeout(() => {
		resolve(299);
	}, 2000);
	reject("no volvio");
});
newPromise
	.then((money) => {
		return `mi ${money} esta ok`;
	})
	.catch((reason) => {
		console.warn(reason);
	})
	.finally(() => {
		console.log("continuar");
	});
