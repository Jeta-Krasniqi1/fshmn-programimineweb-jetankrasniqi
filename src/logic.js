export function selectExpenses(items, category) {
  if(category = "Të gjitha")
  {shown = items}
  else{
  shown = items.filter(item => item.category === category ) }
  return shown;
}

export function sumExpenses(shown) {
  sum = shown[0].amount;
   for( i = 0; i< shown.length; i++) {
    sum = sum + shown[i].amount
   }
  return sum;
}

export function isOver(total, budget) {
  if (total<=budget){
  return false;
  }
  else { return false }
}
