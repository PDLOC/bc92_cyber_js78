/**
 * Bài 1
 * 
 * Đầu vào
 * Dom tới number_1 để láy giá trị từ input
 * 
 * 
 * Xử lý 
 * Tạo một mảng rỗng
 * Tạo biên sum = 0
 *  + Dùng push để đẩy giá trị được lấy từ number_1 gán vào mảng
 *     + Sau đó dùng vòng lặp for chạy trong mang_1.length
 *         => Kiểm tra nếu number % 2 === 0 => sum += num 
 * 
 * 
 * Đầu ra
 * Hiển thị những giá trị trong mảng ra UI
 * Hiển thị tổng các số dương ra UI
 * 
 */

const mang = [];

function themVaoMang_1() {
    const number_1 = document.getElementById("number_1").value * 1;

    mang.push(number_1);

    const spanInfo_1 = document.getElementById("spanInfo_1");
    spanInfo_1.innerHTML = mang.join(", ");
}

function tinhTongSoDuong() {
    let sum = 0;
    for (let i = 0; i < mang.length; i++) {
        const num = mang[i];
        if (num % 2 === 0) {
            sum += num;
        }
    }
    const spanInfo_2 = document.getElementById("spanInfo_2");
    spanInfo_2.innerHTML = sum;
}


/**
 * Bài 2
 * 
 * Đầu vào
 * Dom tới number_2 để láy giá trị từ input
 * 
 * 
 * Xử lý 
 * Tạo một mảng rỗng
 * Tạo biến count = 0
 *  + Dùng push để đẩy giá trị được lấy từ number_2 gán vào mảng
 *     + Sau đó dùng vòng lặp for chạy trong mang_2.length
 *         => Kiểm tra nếu number % 2 === 0 => count ++;
 * 
 * 
 * Đầu ra
 * Hiển thị những giá trị trong mảng ra UI
 * Hiển thị tổng các số dương ra UI
 * 
 */
const mang_2 = [];

function themVaoMang_2() {
    const number_2 = document.getElementById("number_2").value * 1;

    mang_2.push(number_2);

    const spanInfo_3 = document.getElementById("spanInfo_3");
    spanInfo_3.innerHTML = mang_2.join(", ");
}

function demSoDuong() {
    let count = 0;
    for (let i = 0; i < mang_2.length; i++) {
        const num = mang_2[i];
        if (num % 2 === 0) {
            count++;
        }
    }
    const pInfo_4 = document.getElementById("pInfo_4");
    const spanInfo_4 = document.getElementById("spanInfo_4");
    pInfo_4.style.display = "block";
    spanInfo_4.innerHTML = count;
}


/**
 * Bài 3
 * 
 * Đầu vào
 * Dom tới number_3 để láy giá trị từ input
 * 
 * 
 * Xử lý 
 * Tạo một mảng rỗng
 * Tạo biến min = 0
 *  + Dùng push để đẩy giá trị được lấy từ number_3 gán vào mảng
 *     + Sau đó dùng vòng lặp for chạy trong mang_3.length
 *         dùng Math.min để tìm số nhỏ nhất trong mảng
 * 
 * 
 * Đầu ra
 * Hiển thị những giá trị trong mảng ra UI
 * Hiển thị tổng các số dương ra UI
 * 
 */
const mang_3 = [];
function themVaoMang_3() {
    const number_3 = document.getElementById("number_3").value * 1;

    mang_3.push(number_3);

    const spanInfo_5 = document.getElementById("spanInfo_5");
    spanInfo_5.innerHTML = mang_3.join(", ");
}

function soNhoNhat() {
    let min = 0;
    for (let i = 0; i < mang_3.length; i++) {
        min = Math.min(mang_3[i]);
    }
    const spanInfo_6 = document.getElementById("spanInfo_6");
    spanInfo_6.innerHTML = min;
}


/**
 * 
 * Bài 4
 * 
 * Đầu vào
 * Dom tới number_4 để giá trị từ input
 * Dom tới spanInfo_7 để gán giá trị
 * Dom tới spanInfo_8 để gán giá trị
 * 
 * Xử lý
 * Tạo biến chứa mảng rỗng
 * Tạo biến min = 0;
 * Dùng push để đẩy những giá trị number_4 vào mảng
 * Dùng for để lấy những giá trị có trong mảng => tạo biến number gán giá trị của mảng
 *       + Điều kiện nếu number > 0 
 *                  => min === 0 || number < min => min = number
 * 
 * 
 * 
 * Đầu ra
 * In những số trong mảng hiển thị ra UI
 * In kết quả ra UI
 * 
 */
const mang_4 = [];
function themVaoMang_4() {
    const number_4 = document.getElementById("number_4").value * 1;
    mang_4.push(number_4);

    const spanInfo_7 = document.getElementById("spanInfo_7");
    spanInfo_7.innerHTML = mang_4.join(", ");

}

function soDuongNhoNhat() {
    let min = 0;

    for (let i = 0; i < mang_4.length; i++) {
        const number = mang_4[i]; // 5 6 1 -5
        if (number > 0) {
            if (min === 0 || number < min) {
                min = number;
            }
        }
    }

    const spanInfo_8 = document.getElementById("spanInfo_8");
    spanInfo_8.innerHTML = min;
}




/**
 * Bài 5
 * 
 * Đầu vào
 * Dom tới number_5 để giá trị từ input
 * Dom tới spanInfo_9 để gán giá trị
 * Dom tới spanInfo_10 để gán giá trị
 * 
 * Xử lý 
 * Tạo một mảng rỗng mang_5 = []
 * Dùng push để đẩy những giá trị number_5 vào mảng
 *     + Dùng for để lấy những giá trị có trong mảng
 *          - Tạo biến number = mang_5[i], tạo biến soCuoiCung = 0
 *               Kiểm tra number % 2 === 0 (số chẵn) => soCuoiCung = number để lấy số chẵn cuối cùng trong
 *                     Ngược lại nếu không có số chẵn thì soCuoiCung = -1
 * 
 * Đầu ra
 * In những số trong mảng hiển thị ra UI
 * In kết quả ra UI
 * 
 */
const mang_5 = [];
function themVaoMang_5() {
    const number_5 = document.getElementById("number_5").value * 1;
    mang_5.push(number_5);

    const spanInfo_9 = document.getElementById("spanInfo_9");
    spanInfo_9.innerHTML = mang_5.join(", ");

}

function soChanCuoiCung() {
    let soCuoiCung = 0
    for (let i = 0; i < mang_5.length; i++) {
        const number = mang_5[i];

        if (number % 2 === 0) {
            soCuoiCung = number;
        } else {
            soCuoiCung = -1;
        }
    }
    const spanInfo_10 = document.getElementById("spanInfo_10");
    spanInfo_10.innerHTML = soCuoiCung;
}


/**
 * Bài 6
 * 
 * Đầu vào
 * Dom tới number_6 để giá trị từ input
 * Dom tới spanInfo_11 để gán giá trị
 * Dom tới spanInfo_12 để gán giá trị
 * 
 * Xử lý 
 *  tạo biến index = 0;
 *  tạo biến index_1 = 0;
 *  tạo biến number_change_1 để lấy giá trị cần đổi
 *  tạo biến number_change_2 để lấy giá trị cần đổi
 *  
 * Dùng lastIndexOf để lấy vị trí của giá trị trong mảng
 * 
 * Tạo temp = mang_6[index];
 *     mang_6[index] = mang_6[index_1];
 *     mang_6[index_1] = temp;
 *   => thay đổi vị trí của nhau
 * 
 * Đầu ra
 * In những số trong mảng hiển thị ra UI
 * In kết quả ra UI
 * 
 */
const mang_6 = [];
function themVaoMang_6() {
    const number_6 = document.getElementById("number_6").value * 1;
    mang_6.push(number_6);

    const spanInfo_11 = document.getElementById("spanInfo_11");
    spanInfo_11.innerHTML = mang_6.join(", ");

}


function doiViTri() {
    let index = 0;
    let index_1 = 0;
    const number_change_1 = document.getElementById("number_change_1").value * 1;
    const number_change_2 = document.getElementById("number_change_2").value * 1;

    index = mang_6.lastIndexOf(number_change_1);
    index_1 = mang_6.lastIndexOf(number_change_2);

    const temp = mang_6[index];
    mang_6[index] = mang_6[index_1];
    mang_6[index_1] = temp;

    const spanInfo_12 = document.getElementById("spanInfo_12");
    spanInfo_12.innerHTML = mang_6.join(", ");
}

/**
 * Bài 7
 * 
 * Đầu vào
 * Dom tới number_7 để giá trị từ input
 * Dom tới spanInfo_13 để gán giá trị
 * Dom tới spanInfo_14 để gán giá trị
 * 
 * Xử lý 
 * Tạo mảng rỗng
 * dùng push để gán những giá trị vào mảng
 * Sử dụng phương thức bubble sort để sắp xếp tăng dần các giá trị trong mảng
 * 
 * 
 * 
 * Đầu ra
 * In những số trong mảng hiển thị ra UI
 * In kết quả ra UI
 * 
 */
const mang_7 = [];
function themVaoMang_7() {
    const number_7 = document.getElementById("number_7").value * 1;
    mang_7.push(number_7);

    const spanInfo_13 = document.getElementById("spanInfo_13");
    spanInfo_13.innerHTML = mang_7.join(", ");

}

function sapXepTangDan() {
    for (let i = 0; i < mang_7.length; i++) {
        let check = true;
        for (let j = i + 1; j < mang_7.length; j++) {
            if (mang_7[i] > mang_7[j]) {
                const temp = mang_7[i];
                mang_7[i] = mang_7[j];
                mang_7[j] = temp;

                check = false;
            }
        }
        if (check) {
            break;
        }
    }

    const spanInfo_14 = document.getElementById("spanInfo_14");
    spanInfo_14.innerHTML = mang_7.join(", ");
}
/**
 * Bài 8
 * 
 * Đầu vào
 * Dom tới number_8 để giá trị từ input
 * Dom tới spanInfo_15 để gán giá trị
 * Dom tới spanInfo_16 để gán giá trị
 * 
 * Xử lý 
 * Tạo 2 mảng rỗng mang_8 và mang_9
 * Dùng push để gán giá trị vào mang_8
 * Tạo biến checkSoNguyenTo = true;
 * Tạo biến number
 * Dùng for để duyệt những giá trị trong mảng => number = mang_8[i] 
 *      + Kiểm tra number < 0 => checkSoNguyenTo = fasle
 *          + Tiếp tục dùng for J để kiểm tra số nguyên tố nếu number % j === 0 => checkSoNguyenTo = false 
 *            => nếu kiểm tra là số nguyên tố thì push giá trị vào mang_9
 * 
 * 
 * Đầu ra
 * In những số trong mảng hiển thị ra UI
 * In kết quả số nguyên tố ra UI
 * 
 */
const mang_8 = [];
function themVaoMang_8() {
    const number_8 = document.getElementById("number_8").value * 1;
    mang_8.push(number_8);

    const spanInfo_15 = document.getElementById("spanInfo_15");
    spanInfo_15.innerHTML = mang_8.join(", ");

}

function soNguyenTo() {
    const mang_9 = [];

    for (let i = 0; i < mang_8.length; i++) {
        let checkSoNguyenTo = true;
        const number = mang_8[i];
        if (number < 2) {
            checkSoNguyenTo = false;
        } else {
            for (let j = 2; j <= Math.sqrt(number); j++) {
                if (number % j === 0) {
                    checkSoNguyenTo = false;
                    break;
                }
            }
        }

        if (checkSoNguyenTo) {
            mang_9.push(number);
        }
    }
    const spanInfo_16 = document.getElementById("spanInfo_16");
    spanInfo_16.innerHTML = mang_9.join(", ");

}

/**
 * Bài 9
 * 
 * Đầu vào
 * Dom tới number_9 để giá trị từ input
 * Dom tới spanInfo_17 để gán giá trị
 * Dom tới spanInfo_18 để gán giá trị
 * 
 * Xử lý 
 * Tạo 2 mảng rỗng mang_10 và mang_11
 * Dùng for để lấy những giá trị trong mảng => tạo biến number = mang_10[i]
 *          + Dùng Number.isInteger để kiểm tra số nguyên => true => push number vào mang_11 => in ra UI
 * 
 * Đầu ra
 * In những số trong mảng hiển thị ra UI
 * In kết quả ra UI
 * 
 */
const mang_10 = [];
function themVaoMang_9() {
    const number_9 = document.getElementById("number_9").value * 1;
    mang_10.push(number_9);

    const spanInfo_17 = document.getElementById("spanInfo_17");
    spanInfo_17.innerHTML = mang_10.join(", ");

}

function soNguyen() {
    const mang_11 = [];

    for (let i = 0; i < mang_10.length; i++) {
        const number = mang_10[i];
        if (Number.isInteger(number)) {
            mang_11.push(number);

        }
    }

    const spanInfo_18 = document.getElementById("spanInfo_18");
    spanInfo_18.innerHTML = mang_11.join(", ");

}
/**
 * Bài 10
 * 
 * Đầu vào
 * Dom tới number_12 để giá trị từ input
 * Dom tới spanInfo_19 để gán giá trị
 * Dom tới spanInfo_20 để gán giá trị
 * Dom tới divInfo_20 để gán giá trị
 * 
 * Xử lý 
 * Tạo mảng rỗng mang_12
 * Push những giá trị nhập vào mảng
 * 
 * Tạo biến đếm số âm (demAm = 0)
 * Tạo biến đếm số dương (demDuong = 0)
 * Dùng for để lấy những giá trị trong mang_12 => tạo biến number gán cho number từng giá trị trong mảng
 *     + Điều kiện number < 0 => demAm++
 *              ngược lại => demDuong++
 * 
 * so sánh số âm và số dương => in kết quả ra UI
 * 
 * Đầu ra
 * In những số trong mảng hiển thị ra UI
 * In kết quả ra UI
 * 
 */
const mang_12 = [];
function themVaoMang_10() {
    const number_10 = document.getElementById("number_10").value * 1;
    mang_12.push(number_10);

    const spanInfo_19 = document.getElementById("spanInfo_19");
    spanInfo_19.innerHTML = mang_12.join(", ");

}

function soSanhSo() {
    let demDuong = 0;
    let demAm = 0;
    for (let i = 0; i < mang_12.length; i++) {
        const number = mang_12[i];

        if (number < 0) {
            demAm++;
        } else {
            demDuong++;
        }
    }

    const divInfo_20 = document.getElementById("divInfo_20");
    const spanInfo_20 = document.getElementById("spanInfo_20");
    divInfo_20.style.display = "block";
    if (demDuong > demAm) {
        spanInfo_20.innerHTML = ">";
    } else if (demDuong < demAm) {
        spanInfo_20.innerHTML = "<";
    } else {
        spanInfo_20.innerHTML = "=";

    }
}



