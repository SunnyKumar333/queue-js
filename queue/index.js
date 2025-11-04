const {DoublyLinkList}=require("linklist-ds-js");
class Queue{
    constructor(){
        this.dataStructure=new DoublyLinkList();
    }

    enqueue(element){
        this.dataStructure.addToEnd(element);
    }
    dequeue(){
        return this.dataStructure.removeFromHead();
    }
    isEmpty(){
        return this.dataStructure.isEmpty();
    }
    print(){
        this.dataStructure.print();
    }
    get first(){
        if(this.dataStructure.isEmpty()) return null;
        return this.dataStructure.head.next.data;
    }

}

module.exports=Queue;