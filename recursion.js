function printNumber(n) 
{
  if (n > 5) 
  {
    return;
  }
  console.log(n);
  printNumber(n + 1);
}
printNumber(1);