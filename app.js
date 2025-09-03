//условия (if else, swich), операторы

//boolean true, false

// ==, ===

// let num = 5 //string
// let num2 = 5 //number

// console.log(num == num2);
// console.log(num === num2);
// < > <= >= !== ===
//логические операторы

// && (и - жана), || (или - же), ??

// if, else

	// let age = 19

	// if (age <= 18) {
	// 	console.log('сиди дома');
		
	// } else if(age > 18) {
	// 	console.log('welcome');
		
	// } else {
	// 	console.log('error');
		
	// }

	const ball = prompt('Напишите какой сйчал день недели (цифрой)')



	

	if (ball <= 1) {
		console.log('понидельник');	
	}
	 else if(ball <= 2) {
		console.log('Вторник');
	}
		else if(ball <= 3) {
		console.log('Среда');
	} 
	else if(ball <= 4) {
		console.log('Четверг');
	}
	else if(ball <= 5) {
		console.log('Пятница');
	}
	else if(ball <= 6) {
		console.log('Суббота');
	}
	else if(ball <= 7) {
		console.log('Воскресенье');
	}
	else {
		console.log('error');
	}



		const boom = prompt('Напишите цифру от 1 до 12 (вам покажет месяц)')

		if (boom <= 1) {
		console.log('Январь');	
	}
	 else if(boom <= 2) {
		console.log('Февраль');
	}
		else if(boom <= 3) {
		console.log('Март');
	} 
	else if(boom <= 4) {
		console.log('Апрель');
	}
	else if(boom<= 5) {
		console.log('Май');
	}
	else if(boom <= 6) {
		console.log('Июнь');
	}
	else if(boom <= 7) {
		console.log('Июль');
	}
	else if(boom <= 8) {
		console.log('Август');
	}
	else if(boom <= 9) {
		console.log('Сентабрь');
	}
	else if(boom <= 10) {
		console.log('Октябрь');
	}
	else if(boom <= 11) {
		console.log('Ноябрь');
	}
	else if(boom <= 12) {
		console.log('Декабрь');
	}
	else {
		console.log('error');
	}