"use client"

import { useState, type ChangeEvent, type SubmitEvent } from "react";

import type { Form, ValiData } from "@/app/types/Post";

import { setContactApi } from "../_libs/api/ContactApi";

export default function Contact(){

  const [formData, setFormDate] = useState<Form>({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState<ValiData>({
    name: "",
    email: "",
    message: "",
  })

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  //フォームの更新
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;

    setFormDate((perv) => ({
      ...perv,
      [name]: value,
    }));
  };

  //フォームクリア
  const handleClear = () => {
    setFormDate({
      name: "",
      email: "",
      message: "",
    });
  };

  //バリデーションチェック
  const ValiData = (): boolean => {
    
    const newErrors: ValiData = {};

    //name
    if(!formData.name.trim()){
      newErrors.name = "お名前は必須です。";
    }else if(formData.name.length > 30){
      newErrors.name = "文字数は30文字以内で入力してください。";
    }

    //email
    if(!formData.email.trim()){
      newErrors.email = "メールアドレスは必須です。";
    }else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)){
      newErrors.email = "メールアドレスアドレスの形式が正しくありません。";
    }

    //message
    if(!formData.message.trim()){
      newErrors.message = "本文は必須です。";
    }else if(formData.message.length > 500){
      newErrors.message = "本文は500文字以内で入力してください";
    }
    
    //バリデーションエラーの情報を登録
    setErrors(newErrors);

    //バリデーションエラーが存在する場合true、存在しない場合falseを返す
    return Object.keys(newErrors).length === 0;
  }

  //送信処理
  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const isValid: boolean = ValiData();

    //バリデーションチェック
    if(!isValid) return;

    //フォームの操作を不可
    setIsSubmitting(true);

    try{
      //APIの呼び出し
      await setContactApi(formData);

      //API送信後正常終了した場合アラートを表示
      alert("送信しました");
      handleClear();
      
    }catch(err){
      //APIの送信に失敗した場合
      alert('送信に失敗しました');
      
    }finally{
      setIsSubmitting(false);

    }
  };



  return(
    <div>
      <div className="max-w-200 mx-auto">
        <h1 className="text-xl font-bold mb-10">問い合わせフォーム</h1>

        <form onSubmit={handleSubmit}>
          <fieldset disabled={isSubmitting}>
            <div className="flex justify-between items-center mb-6">
              <label htmlFor="name" className="w-60">お名前</label>
              <div className="w-full">
                <input
                  id="name"
                  name="name"
                  className="border border-gray-300 rounded-lg p-4 w-full"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                />
                {errors.name && (
                  <p className="text-red-500 mt-2">
                    {errors.name}
                  </p>
                )}
              </div>
            </div>

            <div className="flex justify-between items-center mb-6">
              <label htmlFor="email" className="w-60">メールアドレス</label>
              <div className="w-full">
                <input
                  id="email"
                  name="email"
                  className="border border-gray-300 rounded-lg p-4 w-full"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                />
                {errors.email && (
                  <p className="text-red-500 mt-2">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="flex justify-between items-center mb-6">
              <label htmlFor="message" className="w-60">本文</label>
              <div className="w-full">
                <textarea
                  id="message"
                  name="message"
                  rows={8}
                  className="w-full border border-gray-300 rounded-lg p-4"
                  value={formData.message}
                  onChange={handleChange}
                />
                {errors.message && (
                  <p className="text-red-500 mt-2">
                    {errors.message}
                  </p>
                )}
              </div>
            </div>

            <div className="flex justify-center mt-10">
              <button
                type="submit"
                className="bg-gray-800 text-white font-bold py-2 px-4 rounded-lg mr-4"
                disabled={isSubmitting}
                >
                送信
              </button>
              <button
                type="button"
                className="bg-gray-200 font-bold py-2 px-4 rounded-lg"
                onClick={handleClear}
                disabled={isSubmitting}
                >
                クリア 
              </button>
            </div>
          </fieldset>
        </form>

      </div>
    </div>
  );
}