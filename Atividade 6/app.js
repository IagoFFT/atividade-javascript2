let numero = Number(prompt("Digite um número para ver a  tabuada"));
 
for (let tabuada = 1; tabuada <= 10; tabuada++) {

    document.writeln(numero + " x " + tabuada + " = " + (numero * tabuada) + "<br/>");
}