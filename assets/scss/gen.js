const sass = require('sass');
const fs = require('fs');


const {list} = require("./genConfig");

for(let scssPath in list){
    const expandCssPath = __dirname + "/" + list[scssPath];
    const compressedCssPath = expandCssPath.replace('.css', '.min.css');
    scssPath = __dirname + "/" + scssPath;

    sass.render(
        {
            file: scssPath,
            outputStyle: 'expanded',
            linefeed: 'crlf'
        },
        function (error, result) {
            if (!error) {
                fs.writeFileSync(expandCssPath, result.css);
                console.log('Thành công: ', expandCssPath);
            } else {
                console.error('Lỗi:', expandCssPath, error);
            }
        }
    );
    sass.render(
        {
            file: scssPath,
            outputStyle: 'compressed',
            linefeed: 'crlf'
        },
        function (error, result) {
            if (!error) {
                fs.writeFileSync(compressedCssPath, result.css);
                console.log('Thành công: ', compressedCssPath);
            } else {
                console.error('Lỗi:', compressedCssPath, error);
            }
        }
    );
}