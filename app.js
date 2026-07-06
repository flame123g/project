const http=require('http');
//const {v4:uuidv4}=require("uuid");
let PriceResult={};

const requestListen=(req,res)=>{
    const headers={
        'Access-Control-Allow-Headers': 'Content-Type, Authorization, Content-Length, X-Requested-With',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'PATCH, POST, GET,OPTIONS,DELETE',
        'Content-Type': 'application/json'
    };
    
    if(req.url==="/seeddata" && req.method==="GET"){  //取得seeddata
        const price=Math.round(Math.random()*10*100)/100;   //價格數字-美金
        PriceResult={
            provider:"mockSocurce",
            price: price,
            currency:"USD",  //幣別
            rawText:`$ ${Number(price).toLocaleString('zh-TW')}`,  //原始價格文字
            fetchedAt:Date.now().toString()
        };
        //`NT$ ${Number(amount).toLocaleString('zh-TW')}`;
        res.writeHead(200,headers);
        res.write(JSON.stringify({"status":"success","data":PriceResult}));
        res.end();
    }else if(req.method==="OPTIONS"){ //PREFLIGHT狀況
        res.writeHead(200,headers);
        res.end();
    }else{
        res.writeHead(404,headers);
        res.write(JSON.stringify({
            "status":"failure",
            "message":"無此路由，請再確認網址輸入的內容"
        }));
        res.end();
    };
};



const server=http.createServer(requestListen);
const PORT = process.env.PORT || 3009;

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

server.on('error', (error) => {
    console.error('Server error:', error);
    process.exit(1);
});
