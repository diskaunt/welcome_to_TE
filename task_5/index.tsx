'use client';

import { useState, lazy, Suspense } from 'react';
import useSWR from 'swr';

import styles from './page.module.css';

import { fetchOnePost } from '@/libs/fetchOnePost';

const ComponentOne = () => {
  const { data } = useSWR('custom_key', fetchOnePost);
  //...some logic

  return data ? (
    <div className={styles.card}>
      <h2>{data.title}</h2>
      <p>{data.body}</p>
      <span>ComponentOne</span>
    </div>
  ) : (
    <div>...Loading ComponentOne</div>
  );
};

const preload = (data) => {
  void getItem(id)
}

// Не уверен что верно понял суть задания, но если сделать одинаковый ключ, то данные для второй компоненты будут выводиться моментально после того как она уже была загружена
const ComponentTwo = () => {
  const { data } = useSWR('custom_key', () =>
    fetchOnePost({ delayMS: 2000 })
  );
  //...some logic
	preload(data)

  return data ? (
    <div className={styles.card}>
      <h2>{data.title}</h2>
      <p>{data.body}</p>
      <span>ComponentTwo</span>
    </div>
  ) : (
    <div>...Loading ComponentTwo</div>
  );
};

export default function Home() {
  const [showComponentTwo, setShowComponentTwo] = useState(false);

  return (
    <main className={styles.main}>
      <div className={styles.description}>
        <ComponentOne />
        {showComponentTwo ? (
            <ComponentTwo />
        ) : (
          <button
            className={styles.btn}
            onClick={() => setShowComponentTwo(true)}
          >
            Show ComponentTwo
          </button>
        )}
      </div>
    </main>
  );
}
