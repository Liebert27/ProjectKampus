export default function HelloWorld(){
    const contohData = {
         nama : "Pedro",
        nim : "3123123",
        tanggal : "3123123"
    }
    return (
        <div>
            <img src="img/download (1).jpg" alt="gambar-aja" class="full-width-img"/>
            <h1>Hello World</h1>
            <p>Selamat Belajar ReactJs</p>
            <GretingBinjai/>
            <QuoteText/>
            <UserCard 
            nama = "Pedro"
            nim = "3123123"
            tanggal = "3123123"/>
            <UserCard {...contohData}/>

        </div>
    )
}

function GretingBinjai(){
    return(
        <div>
        <small>Salam Dari Binjai</small>
        <br/>
        <small>Salam</small>
        </div>
    )
}

function QuoteText() {
    const text = "Mulutmu Harimaumu"; 
    const text2 = "itulah peribahasa yang di sampaikan";
    return (
        <div>
            <hr/>
            <p>{text.toLowerCase()}</p> 
            <p>{text2.toLocaleUpperCase()}</p>
        </div>
    )
}    

function UserCard(props){
    return (
        <div>
            <hr/>
            <h3>Nama: {props.nama}</h3>
            <p>NIM: {props.nim}</p>
            <p>Tanggal: {props.tanggal}</p>
        </div>
    )
}