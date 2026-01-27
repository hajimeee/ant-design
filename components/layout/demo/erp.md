---
order: 10
title:
  zh-CN: ERP 管理台
  en-US: ERP Console
---

## zh-CN

覆盖供应商、商品、销售单、采购单、库存与财务统计等核心流程的 ERP 示例。

## en-US

An ERP demo covering suppliers, products, sales orders, purchase orders, inventory, and finance stats.

````jsx
import {
  Layout,
  Menu,
  Icon,
  Table,
  Input,
  Button,
  Tag,
  Card,
  Modal,
  Upload,
  message,
  InputNumber,
  Row,
  Col,
  DatePicker,
  Select,
  Divider,
} from 'antd';
import moment from 'moment';

const { Header, Sider, Content } = Layout;
const { TextArea } = Input;
const { RangePicker } = DatePicker;
const { Option } = Select;

const supplierSeed = [
  {
    id: 'SUP-1001',
    name: '华东电子',
    contact: '李凯',
    phone: '13800001111',
    level: 'A',
    city: '上海',
    address: '上海市浦东新区张江路 88 号',
    status: '合作中',
  },
  {
    id: 'SUP-1002',
    name: '华北精工',
    contact: '赵青',
    phone: '13900002222',
    level: 'A',
    city: '北京',
    address: '北京市朝阳区望京街 6 号',
    status: '合作中',
  },
  {
    id: 'SUP-1003',
    name: '苏州智造',
    contact: '孙晓',
    phone: '13600003333',
    level: 'B',
    city: '苏州',
    address: '苏州市工业园区星湖街 20 号',
    status: '评估中',
  },
  {
    id: 'SUP-1004',
    name: '宁波机电',
    contact: '王铭',
    phone: '13700004444',
    level: 'B',
    city: '宁波',
    address: '宁波市鄞州区兴宁路 16 号',
    status: '暂停',
  },
];

const productSeed = [
  {
    id: 'SKU-2001',
    name: '工业相机',
    shortName: '相机',
    category: '视觉设备',
    unit: '台',
    price: 3200,
    supplier: '华东电子',
    barcode: '6902001001',
  },
  {
    id: 'SKU-2002',
    name: '镜头模组',
    shortName: '镜头',
    category: '视觉设备',
    unit: '件',
    price: 800,
    supplier: '华东电子',
    barcode: '6902001002',
  },
  {
    id: 'SKU-2003',
    name: '运动控制卡',
    shortName: '控制卡',
    category: '控制组件',
    unit: '块',
    price: 1500,
    supplier: '华北精工',
    barcode: '6902001003',
  },
  {
    id: 'SKU-2004',
    name: '精密轴承',
    shortName: '轴承',
    category: '机械部件',
    unit: '套',
    price: 260,
    supplier: '苏州智造',
    barcode: '6902001004',
  },
  {
    id: 'SKU-2005',
    name: '伺服电机',
    shortName: '电机',
    category: '动力系统',
    unit: '台',
    price: 4200,
    supplier: '宁波机电',
    barcode: '6902001005',
  },
];

const salesSeed = [
  {
    id: 'SO-202501-001',
    customer: '苏州德工',
    date: '2025-01-06',
    amount: 68000,
    status: '待发货',
    items: [
      { name: '工业相机', qty: 10, price: 3200 },
      { name: '镜头模组', qty: 10, price: 800 },
    ],
  },
  {
    id: 'SO-202501-002',
    customer: '无锡智造',
    date: '2025-01-10',
    amount: 35600,
    status: '已出库',
    items: [
      { name: '运动控制卡', qty: 12, price: 1500 },
      { name: '精密轴承', qty: 40, price: 260 },
    ],
  },
  {
    id: 'SO-202501-003',
    customer: '杭州精研',
    date: '2025-01-12',
    amount: 43800,
    status: '待发货',
    items: [
      { name: '伺服电机', qty: 8, price: 4200 },
      { name: '精密轴承', qty: 30, price: 260 },
    ],
  },
];

const purchaseSeed = [
  {
    id: 'PO-202501-001',
    supplier: '华东电子',
    date: '2025-01-03',
    amount: 54000,
    status: '待入库',
    items: [
      { name: '工业相机', qty: 12, price: 2800 },
      { name: '镜头模组', qty: 16, price: 650 },
    ],
  },
  {
    id: 'PO-202501-002',
    supplier: '华北精工',
    date: '2025-01-08',
    amount: 27000,
    status: '已入库',
    items: [
      { name: '运动控制卡', qty: 15, price: 1500 },
      { name: '线缆组件', qty: 60, price: 150 },
    ],
  },
  {
    id: 'PO-202501-003',
    supplier: '苏州智造',
    date: '2025-01-15',
    amount: 15600,
    status: '在途',
    items: [
      { name: '精密轴承', qty: 60, price: 220 },
    ],
  },
];

const inventorySeed = [
  { product: '工业相机', onHand: 18, inTransit: 12, shortage: 6 },
  { product: '镜头模组', onHand: 25, inTransit: 10, shortage: 0 },
  { product: '运动控制卡', onHand: 8, inTransit: 15, shortage: 7 },
  { product: '精密轴承', onHand: 50, inTransit: 60, shortage: 0 },
  { product: '伺服电机', onHand: 6, inTransit: 4, shortage: 5 },
  { product: '线缆组件', onHand: 120, inTransit: 30, shortage: 0 },
];

const financeSeed = [
  {
    id: 'FIN-001',
    date: '2025-01-05',
    type: 'income',
    amount: 128000,
    category: '销售回款',
    remark: '苏州德工',
  },
  {
    id: 'FIN-002',
    date: '2025-01-06',
    type: 'expense',
    amount: 54000,
    category: '采购付款',
    remark: '华东电子',
  },
  {
    id: 'FIN-003',
    date: '2025-01-10',
    type: 'income',
    amount: 35600,
    category: '销售回款',
    remark: '无锡智造',
  },
  {
    id: 'FIN-004',
    date: '2025-01-12',
    type: 'expense',
    amount: 27000,
    category: '采购付款',
    remark: '华北精工',
  },
  {
    id: 'FIN-005',
    date: '2025-01-15',
    type: 'income',
    amount: 43800,
    category: '销售回款',
    remark: '杭州精研',
  },
  {
    id: 'FIN-006',
    date: '2025-01-18',
    type: 'expense',
    amount: 15600,
    category: '采购付款',
    remark: '苏州智造',
  },
];

const statusColors = {
  合作中: 'green',
  评估中: 'orange',
  暂停: 'red',
  待发货: 'orange',
  已出库: 'blue',
  已完成: 'green',
  待入库: 'orange',
  已入库: 'green',
  在途: 'blue',
};

function formatMoney(value) {
  const number = Number(value) || 0;
  return `¥${number.toLocaleString()}`;
}

function filterByQuery(records, keys, query) {
  const keyword = String(query || '').trim().toLowerCase();
  if (!keyword) {
    return records;
  }
  return records.filter((record) => {
    return keys.some((key) => {
      return String(record[key] || '').toLowerCase().indexOf(keyword) !== -1;
    });
  });
}

class ErpDemo extends React.Component {
  state = {
    activeModule: 'suppliers',
    suppliers: supplierSeed,
    supplierQuery: '',
    supplierDetail: null,
    supplierModalVisible: false,
    products: productSeed,
    productQuery: '',
    productDetail: null,
    productModalVisible: false,
    productShortNameDraft: '',
    salesOrders: salesSeed,
    salesQuery: '',
    salesDetail: null,
    salesModalVisible: false,
    salesPriceDraft: 0,
    salesImportCount: 0,
    purchaseOrders: purchaseSeed,
    purchaseQuery: '',
    purchaseDetail: null,
    purchaseModalVisible: false,
    purchaseOcrText: '',
    purchaseOcrItems: [],
    inventoryQuery: '',
    financeRecords: financeSeed,
    financeRange: [moment('2025-01-01'), moment('2025-01-31')],
    financeType: 'all',
  };

  handleMenuClick = ({ key }) => {
    this.setState({ activeModule: key });
  }

  handleSupplierQueryChange = (event) => {
    this.setState({ supplierQuery: event.target.value });
  }

  handleProductQueryChange = (event) => {
    this.setState({ productQuery: event.target.value });
  }

  handleSalesQueryChange = (event) => {
    this.setState({ salesQuery: event.target.value });
  }

  handlePurchaseQueryChange = (event) => {
    this.setState({ purchaseQuery: event.target.value });
  }

  handleInventoryQueryChange = (event) => {
    this.setState({ inventoryQuery: event.target.value });
  }

  handleFinanceRangeChange = (range) => {
    this.setState({ financeRange: range });
  }

  handleFinanceTypeChange = (value) => {
    this.setState({ financeType: value });
  }

  handleSalesImport = (file) => {
    const { salesOrders, salesImportCount } = this.state;
    const nextCount = salesImportCount + 1;
    const nextOrder = {
      id: `SO-IMP-${nextCount}`,
      customer: 'Excel 导入客户',
      date: moment().format('YYYY-MM-DD'),
      amount: 12500,
      status: '待发货',
      items: [
        { name: '工业相机', qty: 2, price: 3200 },
        { name: '线缆组件', qty: 6, price: 150 },
      ],
    };
    this.setState({
      salesOrders: [nextOrder, ...salesOrders],
      salesImportCount: nextCount,
    });
    message.success(`已导入 ${file.name}`);
    return false;
  }

  openSupplierDetail = (record) => {
    this.setState({
      supplierDetail: record,
      supplierModalVisible: true,
    });
  }

  closeSupplierModal = () => {
    this.setState({
      supplierModalVisible: false,
      supplierDetail: null,
    });
  }

  openProductDetail = (record) => {
    this.setState({
      productDetail: record,
      productModalVisible: true,
      productShortNameDraft: record.shortName,
    });
  }

  closeProductModal = () => {
    this.setState({
      productModalVisible: false,
      productDetail: null,
      productShortNameDraft: '',
    });
  }

  handleShortNameChange = (event) => {
    this.setState({ productShortNameDraft: event.target.value });
  }

  saveProductShortName = () => {
    const { productDetail, productShortNameDraft, products } = this.state;
    if (!productDetail) {
      return;
    }
    const nextShortName = productShortNameDraft.trim();
    if (!nextShortName) {
      message.warning('简称不能为空');
      return;
    }
    const nextProducts = products.map(item => (item.id === productDetail.id
      ? { ...item, shortName: nextShortName }
      : item));
    this.setState({
      products: nextProducts,
      productDetail: { ...productDetail, shortName: nextShortName },
    });
    message.success('商品简称已更新');
  }

  openSalesDetail = (record) => {
    this.setState({
      salesDetail: record,
      salesModalVisible: true,
      salesPriceDraft: record.amount,
    });
  }

  closeSalesModal = () => {
    this.setState({
      salesModalVisible: false,
      salesDetail: null,
      salesPriceDraft: 0,
    });
  }

  handleSalesPriceChange = (value) => {
    this.setState({ salesPriceDraft: value });
  }

  saveSalesPrice = () => {
    const { salesOrders, salesDetail, salesPriceDraft } = this.state;
    if (!salesDetail) {
      return;
    }
    const nextAmount = Number(salesPriceDraft || 0);
    const nextOrders = salesOrders.map(order => (order.id === salesDetail.id
      ? { ...order, amount: nextAmount }
      : order));
    this.setState({
      salesOrders: nextOrders,
      salesDetail: { ...salesDetail, amount: nextAmount },
    });
    message.success('销售价已更新');
  }

  openPurchaseDetail = (record) => {
    this.setState({
      purchaseDetail: record,
      purchaseModalVisible: true,
      purchaseOcrText: '',
      purchaseOcrItems: [],
    });
  }

  closePurchaseModal = () => {
    this.setState({
      purchaseModalVisible: false,
      purchaseDetail: null,
      purchaseOcrText: '',
      purchaseOcrItems: [],
    });
  }

  handleOcrTextChange = (event) => {
    this.setState({ purchaseOcrText: event.target.value });
  }

  handleOcrParse = () => {
    const { purchaseOcrText } = this.state;
    const lines = purchaseOcrText.split(/\n+/).map(line => line.trim()).filter(Boolean);
    const items = lines.map((line, index) => {
      const match = line.match(/(.+?)\s*[xX*]?\s*([0-9]+(?:\.[0-9]+)?)$/);
      if (match) {
        return {
          key: `ocr-${index}`,
          name: match[1].trim(),
          qty: parseFloat(match[2]),
        };
      }
      return {
        key: `ocr-${index}`,
        name: line,
        qty: 1,
      };
    });
    if (!items.length) {
      message.warning('未识别到有效条目');
    } else {
      message.success(`识别到 ${items.length} 条采购项`);
    }
    this.setState({ purchaseOcrItems: items });
  }

  applyOcrItems = () => {
    const { purchaseDetail, purchaseOcrItems, purchaseOrders } = this.state;
    if (!purchaseDetail || !purchaseOcrItems.length) {
      return;
    }
    const mergedItems = purchaseDetail.items.concat(
      purchaseOcrItems.map(item => ({
        name: item.name,
        qty: item.qty,
        price: 0,
      }))
    );
    const nextOrders = purchaseOrders.map(order => (order.id === purchaseDetail.id
      ? { ...order, items: mergedItems }
      : order));
    this.setState({
      purchaseOrders: nextOrders,
      purchaseDetail: { ...purchaseDetail, items: mergedItems },
      purchaseOcrItems: [],
    });
    message.success('识别条目已追加到采购单');
  }

  renderSuppliers() {
    const { suppliers, supplierQuery } = this.state;
    const dataSource = filterByQuery(
      suppliers,
      ['id', 'name', 'contact', 'phone', 'city'],
      supplierQuery,
    );
    const columns = [
      { title: '供应商编号', dataIndex: 'id', width: 120 },
      { title: '供应商名称', dataIndex: 'name', width: 160 },
      { title: '联系人', dataIndex: 'contact', width: 100 },
      { title: '电话', dataIndex: 'phone', width: 140 },
      {
        title: '等级',
        dataIndex: 'level',
        width: 80,
        render: level => <Tag color={level === 'A' ? 'green' : 'blue'}>{level}</Tag>,
      },
      {
        title: '状态',
        dataIndex: 'status',
        width: 100,
        render: status => <Tag color={statusColors[status] || 'default'}>{status}</Tag>,
      },
      { title: '城市', dataIndex: 'city', width: 100 },
      {
        title: '操作',
        key: 'action',
        render: (text, record) => (
          <Button size="small" onClick={() => this.openSupplierDetail(record)}>详情</Button>
        ),
      },
    ];
    return (
      <Card className="erp-card" bordered={false}>
        <div className="erp-card-header">
          <div>
            <h3 className="erp-card-title">供应商列表</h3>
            <div className="erp-card-subtitle">共 {dataSource.length} 家供应商</div>
          </div>
          <div className="erp-toolbar">
            <Input.Search
              placeholder="搜索供应商/联系人/电话"
              value={supplierQuery}
              onChange={this.handleSupplierQueryChange}
              style={{ width: 240 }}
            />
            <Button type="primary">新增供应商</Button>
          </div>
        </div>
        <Table columns={columns} dataSource={dataSource} rowKey="id" pagination={{ pageSize: 5 }} />
      </Card>
    );
  }

  renderProducts() {
    const { products, productQuery } = this.state;
    const dataSource = filterByQuery(
      products,
      ['id', 'name', 'shortName', 'category', 'supplier'],
      productQuery,
    );
    const columns = [
      { title: '商品编码', dataIndex: 'id', width: 120 },
      { title: '商品名称', dataIndex: 'name', width: 160 },
      { title: '简称', dataIndex: 'shortName', width: 100 },
      { title: '分类', dataIndex: 'category', width: 120 },
      { title: '单位', dataIndex: 'unit', width: 80 },
      {
        title: '单价',
        dataIndex: 'price',
        width: 120,
        render: value => formatMoney(value),
      },
      { title: '供应商', dataIndex: 'supplier', width: 120 },
      {
        title: '操作',
        key: 'action',
        render: (text, record) => (
          <Button size="small" onClick={() => this.openProductDetail(record)}>详情</Button>
        ),
      },
    ];
    return (
      <Card className="erp-card" bordered={false}>
        <div className="erp-card-header">
          <div>
            <h3 className="erp-card-title">商品列表</h3>
            <div className="erp-card-subtitle">可在详情页编辑商品简称</div>
          </div>
          <div className="erp-toolbar">
            <Input.Search
              placeholder="搜索商品/简称/供应商"
              value={productQuery}
              onChange={this.handleProductQueryChange}
              style={{ width: 220 }}
            />
            <Button type="primary">新增商品</Button>
          </div>
        </div>
        <Table columns={columns} dataSource={dataSource} rowKey="id" pagination={{ pageSize: 5 }} />
      </Card>
    );
  }

  renderSales() {
    const { salesOrders, salesQuery } = this.state;
    const dataSource = filterByQuery(
      salesOrders,
      ['id', 'customer', 'status', 'date'],
      salesQuery,
    );
    const columns = [
      { title: '销售单号', dataIndex: 'id', width: 140 },
      { title: '客户', dataIndex: 'customer', width: 120 },
      { title: '日期', dataIndex: 'date', width: 120 },
      {
        title: '状态',
        dataIndex: 'status',
        width: 100,
        render: status => <Tag color={statusColors[status] || 'default'}>{status}</Tag>,
      },
      {
        title: '金额',
        dataIndex: 'amount',
        width: 140,
        render: value => formatMoney(value),
      },
      {
        title: '操作',
        key: 'action',
        render: (text, record) => (
          <Button size="small" onClick={() => this.openSalesDetail(record)}>详情</Button>
        ),
      },
    ];
    const uploadProps = {
      accept: '.xls,.xlsx',
      showUploadList: false,
      beforeUpload: this.handleSalesImport,
    };
    return (
      <Card className="erp-card" bordered={false}>
        <div className="erp-card-header">
          <div>
            <h3 className="erp-card-title">销售单列表</h3>
            <div className="erp-card-subtitle">支持 Excel 导入与查询</div>
          </div>
          <div className="erp-toolbar">
            <Input.Search
              placeholder="搜索单号/客户"
              value={salesQuery}
              onChange={this.handleSalesQueryChange}
              style={{ width: 220 }}
            />
            <Upload {...uploadProps}>
              <Button><Icon type="upload" />Excel 导入</Button>
            </Upload>
            <Button type="primary">新建销售单</Button>
          </div>
        </div>
        <Table columns={columns} dataSource={dataSource} rowKey="id" pagination={{ pageSize: 5 }} />
      </Card>
    );
  }

  renderPurchase() {
    const { purchaseOrders, purchaseQuery } = this.state;
    const dataSource = filterByQuery(
      purchaseOrders,
      ['id', 'supplier', 'status', 'date'],
      purchaseQuery,
    );
    const columns = [
      { title: '采购单号', dataIndex: 'id', width: 140 },
      { title: '供应商', dataIndex: 'supplier', width: 120 },
      { title: '日期', dataIndex: 'date', width: 120 },
      {
        title: '状态',
        dataIndex: 'status',
        width: 100,
        render: status => <Tag color={statusColors[status] || 'default'}>{status}</Tag>,
      },
      {
        title: '金额',
        dataIndex: 'amount',
        width: 140,
        render: value => formatMoney(value),
      },
      {
        title: '操作',
        key: 'action',
        render: (text, record) => (
          <Button size="small" onClick={() => this.openPurchaseDetail(record)}>详情</Button>
        ),
      },
    ];
    return (
      <Card className="erp-card" bordered={false}>
        <div className="erp-card-header">
          <div>
            <h3 className="erp-card-title">采购单列表</h3>
            <div className="erp-card-subtitle">详情页支持文本智能识别</div>
          </div>
          <div className="erp-toolbar">
            <Input.Search
              placeholder="搜索单号/供应商"
              value={purchaseQuery}
              onChange={this.handlePurchaseQueryChange}
              style={{ width: 220 }}
            />
            <Button type="primary">新建采购单</Button>
          </div>
        </div>
        <Table columns={columns} dataSource={dataSource} rowKey="id" pagination={{ pageSize: 5 }} />
      </Card>
    );
  }

  renderInventory() {
    const { inventoryQuery } = this.state;
    const dataSource = filterByQuery(
      inventorySeed,
      ['product'],
      inventoryQuery,
    );
    const columns = [
      { title: '商品', dataIndex: 'product', width: 160 },
      { title: '在库', dataIndex: 'onHand', width: 120 },
      { title: '在途', dataIndex: 'inTransit', width: 120 },
      {
        title: '缺货',
        dataIndex: 'shortage',
        width: 120,
        render: value => (value > 0 ? <Tag color="red">{value}</Tag> : <Tag color="green">0</Tag>),
      },
    ];
    return (
      <Card className="erp-card" bordered={false}>
        <div className="erp-card-header">
          <div>
            <h3 className="erp-card-title">库存查询</h3>
            <div className="erp-card-subtitle">实时查看在库、在途与缺货数量</div>
          </div>
          <div className="erp-toolbar">
            <Input.Search
              placeholder="搜索商品"
              value={inventoryQuery}
              onChange={this.handleInventoryQueryChange}
              style={{ width: 200 }}
            />
          </div>
        </div>
        <Table columns={columns} dataSource={dataSource} rowKey="product" pagination={{ pageSize: 6 }} />
      </Card>
    );
  }

  renderFinance() {
    const { financeRecords, financeRange, financeType } = this.state;
    const [start, end] = financeRange || [];
    const filtered = financeRecords.filter((record) => {
      if (financeType !== 'all' && record.type !== financeType) {
        return false;
      }
      if (!start || !end) {
        return true;
      }
      const dateValue = moment(record.date, 'YYYY-MM-DD');
      return dateValue.isBetween(start, end, 'day', '[]');
    });
    const incomeTotal = filtered
      .filter(record => record.type === 'income')
      .reduce((sum, record) => sum + record.amount, 0);
    const expenseTotal = filtered
      .filter(record => record.type === 'expense')
      .reduce((sum, record) => sum + record.amount, 0);
    const netTotal = incomeTotal - expenseTotal;
    const columns = [
      { title: '日期', dataIndex: 'date', width: 120 },
      {
        title: '类型',
        dataIndex: 'type',
        width: 100,
        render: value => (
          <Tag color={value === 'income' ? 'green' : 'red'}>
            {value === 'income' ? '收入' : '支出'}
          </Tag>
        ),
      },
      { title: '科目', dataIndex: 'category', width: 140 },
      {
        title: '金额',
        dataIndex: 'amount',
        width: 140,
        render: value => formatMoney(value),
      },
      { title: '备注', dataIndex: 'remark' },
    ];
    return (
      <div>
        <Card className="erp-card erp-section" bordered={false}>
          <div className="erp-card-header">
            <div>
              <h3 className="erp-card-title">财务统计</h3>
              <div className="erp-card-subtitle">按时间范围统计收入与支出</div>
            </div>
            <div className="erp-toolbar">
              <RangePicker value={financeRange} onChange={this.handleFinanceRangeChange} />
              <Select value={financeType} onChange={this.handleFinanceTypeChange} style={{ width: 120 }}>
                <Option value="all">全部</Option>
                <Option value="income">收入</Option>
                <Option value="expense">支出</Option>
              </Select>
            </div>
          </div>
          <Row gutter={16} className="erp-summary">
            <Col span={8}>
              <div className="erp-summary-item">
                <div className="erp-summary-label">收入</div>
                <div className="erp-summary-value income">{formatMoney(incomeTotal)}</div>
              </div>
            </Col>
            <Col span={8}>
              <div className="erp-summary-item">
                <div className="erp-summary-label">支出</div>
                <div className="erp-summary-value expense">{formatMoney(expenseTotal)}</div>
              </div>
            </Col>
            <Col span={8}>
              <div className="erp-summary-item">
                <div className="erp-summary-label">净额</div>
                <div className="erp-summary-value">{formatMoney(netTotal)}</div>
              </div>
            </Col>
          </Row>
        </Card>
        <Card className="erp-card" bordered={false}>
          <Table columns={columns} dataSource={filtered} rowKey="id" pagination={{ pageSize: 6 }} />
        </Card>
      </div>
    );
  }

  renderSupplierModal() {
    const { supplierModalVisible, supplierDetail } = this.state;
    return (
      <Modal
        title="供应商详情"
        visible={supplierModalVisible}
        onCancel={this.closeSupplierModal}
        footer={[
          <Button key="close" onClick={this.closeSupplierModal}>关闭</Button>,
        ]}
      >
        {supplierDetail ? (
          <div className="erp-detail">
            <Row gutter={16}>
              <Col span={12}>
                <div className="erp-detail-label">供应商编号</div>
                <div>{supplierDetail.id}</div>
              </Col>
              <Col span={12}>
                <div className="erp-detail-label">供应商名称</div>
                <div>{supplierDetail.name}</div>
              </Col>
              <Col span={12}>
                <div className="erp-detail-label">联系人</div>
                <div>{supplierDetail.contact}</div>
              </Col>
              <Col span={12}>
                <div className="erp-detail-label">联系电话</div>
                <div>{supplierDetail.phone}</div>
              </Col>
            </Row>
            <Divider />
            <Row gutter={16}>
              <Col span={12}>
                <div className="erp-detail-label">等级</div>
                <div>{supplierDetail.level}</div>
              </Col>
              <Col span={12}>
                <div className="erp-detail-label">状态</div>
                <div>{supplierDetail.status}</div>
              </Col>
              <Col span={24}>
                <div className="erp-detail-label">地址</div>
                <div>{supplierDetail.address}</div>
              </Col>
            </Row>
          </div>
        ) : null}
      </Modal>
    );
  }

  renderProductModal() {
    const { productModalVisible, productDetail, productShortNameDraft } = this.state;
    return (
      <Modal
        title="商品详情"
        visible={productModalVisible}
        onCancel={this.closeProductModal}
        footer={[
          <Button key="cancel" onClick={this.closeProductModal}>关闭</Button>,
          <Button key="save" type="primary" onClick={this.saveProductShortName}>保存简称</Button>,
        ]}
      >
        {productDetail ? (
          <div className="erp-detail">
            <Row gutter={16}>
              <Col span={12}>
                <div className="erp-detail-label">商品编码</div>
                <div>{productDetail.id}</div>
              </Col>
              <Col span={12}>
                <div className="erp-detail-label">商品名称</div>
                <div>{productDetail.name}</div>
              </Col>
              <Col span={12}>
                <div className="erp-detail-label">分类</div>
                <div>{productDetail.category}</div>
              </Col>
              <Col span={12}>
                <div className="erp-detail-label">供应商</div>
                <div>{productDetail.supplier}</div>
              </Col>
            </Row>
            <Divider />
            <Row gutter={16}>
              <Col span={12}>
                <div className="erp-detail-label">单位</div>
                <div>{productDetail.unit}</div>
              </Col>
              <Col span={12}>
                <div className="erp-detail-label">单价</div>
                <div>{formatMoney(productDetail.price)}</div>
              </Col>
              <Col span={24}>
                <div className="erp-detail-label">商品简称</div>
                <Input
                  value={productShortNameDraft}
                  onChange={this.handleShortNameChange}
                  placeholder="输入商品简称"
                />
              </Col>
            </Row>
          </div>
        ) : null}
      </Modal>
    );
  }

  renderSalesModal() {
    const { salesModalVisible, salesDetail, salesPriceDraft } = this.state;
    const columns = [
      { title: '商品', dataIndex: 'name', width: 160 },
      { title: '数量', dataIndex: 'qty', width: 100 },
      {
        title: '单价',
        dataIndex: 'price',
        width: 120,
        render: value => formatMoney(value),
      },
      {
        title: '小计',
        key: 'subtotal',
        render: (text, record) => formatMoney(record.qty * record.price),
      },
    ];
    return (
      <Modal
        title="销售单详情"
        visible={salesModalVisible}
        onCancel={this.closeSalesModal}
        footer={[
          <Button key="cancel" onClick={this.closeSalesModal}>关闭</Button>,
          <Button key="save" type="primary" onClick={this.saveSalesPrice}>保存销售价</Button>,
        ]}
        width={720}
      >
        {salesDetail ? (
          <div className="erp-detail">
            <Row gutter={16}>
              <Col span={12}>
                <div className="erp-detail-label">销售单号</div>
                <div>{salesDetail.id}</div>
              </Col>
              <Col span={12}>
                <div className="erp-detail-label">客户</div>
                <div>{salesDetail.customer}</div>
              </Col>
              <Col span={12}>
                <div className="erp-detail-label">日期</div>
                <div>{salesDetail.date}</div>
              </Col>
              <Col span={12}>
                <div className="erp-detail-label">状态</div>
                <div>{salesDetail.status}</div>
              </Col>
            </Row>
            <Divider />
            <Row gutter={16} className="erp-detail-row">
              <Col span={12}>
                <div className="erp-detail-label">销售价</div>
                <InputNumber
                  min={0}
                  value={salesPriceDraft}
                  onChange={this.handleSalesPriceChange}
                  style={{ width: '100%' }}
                />
              </Col>
              <Col span={12}>
                <div className="erp-detail-label">当前金额</div>
                <div>{formatMoney(salesDetail.amount)}</div>
              </Col>
            </Row>
            <Divider />
            <Table
              columns={columns}
              dataSource={salesDetail.items}
              rowKey={(record, index) => `${record.name}-${index}`}
              pagination={false}
              size="small"
            />
          </div>
        ) : null}
      </Modal>
    );
  }

  renderPurchaseModal() {
    const { purchaseModalVisible, purchaseDetail, purchaseOcrText, purchaseOcrItems } = this.state;
    const columns = [
      { title: '商品', dataIndex: 'name', width: 200 },
      { title: '数量', dataIndex: 'qty', width: 120 },
      {
        title: '单价',
        dataIndex: 'price',
        width: 120,
        render: value => formatMoney(value),
      },
      {
        title: '小计',
        key: 'subtotal',
        render: (text, record) => formatMoney(record.qty * record.price),
      },
    ];
    const ocrColumns = [
      { title: '识别商品', dataIndex: 'name', width: 200 },
      { title: '数量', dataIndex: 'qty', width: 120 },
    ];
    return (
      <Modal
        title="采购单详情"
        visible={purchaseModalVisible}
        onCancel={this.closePurchaseModal}
        footer={[
          <Button key="close" onClick={this.closePurchaseModal}>关闭</Button>,
        ]}
        width={760}
      >
        {purchaseDetail ? (
          <div className="erp-detail">
            <Row gutter={16}>
              <Col span={12}>
                <div className="erp-detail-label">采购单号</div>
                <div>{purchaseDetail.id}</div>
              </Col>
              <Col span={12}>
                <div className="erp-detail-label">供应商</div>
                <div>{purchaseDetail.supplier}</div>
              </Col>
              <Col span={12}>
                <div className="erp-detail-label">日期</div>
                <div>{purchaseDetail.date}</div>
              </Col>
              <Col span={12}>
                <div className="erp-detail-label">状态</div>
                <div>{purchaseDetail.status}</div>
              </Col>
            </Row>
            <Divider />
            <Table
              columns={columns}
              dataSource={purchaseDetail.items}
              rowKey={(record, index) => `${record.name}-${index}`}
              pagination={false}
              size="small"
            />
            <Divider />
            <div className="erp-ocr">
              <div className="erp-detail-label">文本智能识别</div>
              <TextArea
                rows={4}
                value={purchaseOcrText}
                onChange={this.handleOcrTextChange}
                placeholder="例如：工业相机 12\n线缆组件 30"
              />
              <div className="erp-ocr-actions">
                <Button onClick={this.handleOcrParse}>识别</Button>
                <Button type="primary" onClick={this.applyOcrItems} disabled={!purchaseOcrItems.length}>
                  应用到采购单
                </Button>
              </div>
              {purchaseOcrItems.length ? (
                <Table
                  columns={ocrColumns}
                  dataSource={purchaseOcrItems}
                  rowKey="key"
                  pagination={false}
                  size="small"
                  className="erp-ocr-table"
                />
              ) : null}
            </div>
          </div>
        ) : null}
      </Modal>
    );
  }

  renderContent() {
    const { activeModule } = this.state;
    if (activeModule === 'suppliers') {
      return this.renderSuppliers();
    }
    if (activeModule === 'products') {
      return this.renderProducts();
    }
    if (activeModule === 'sales') {
      return this.renderSales();
    }
    if (activeModule === 'purchase') {
      return this.renderPurchase();
    }
    if (activeModule === 'inventory') {
      return this.renderInventory();
    }
    if (activeModule === 'finance') {
      return this.renderFinance();
    }
    return null;
  }

  render() {
    const { activeModule } = this.state;
    return (
      <Layout className="erp-layout">
        <Header className="erp-header">
          <div className="erp-logo">ERP 管理台</div>
          <div className="erp-header-right">
            <Icon type="notification" />
            <span className="erp-header-user">管理员</span>
          </div>
        </Header>
        <Layout>
          <Sider width={220} className="erp-sider">
            <Menu
              mode="inline"
              selectedKeys={[activeModule]}
              onClick={this.handleMenuClick}
              style={{ height: '100%', borderRight: 0 }}
            >
              <Menu.Item key="suppliers"><Icon type="team" />供应商</Menu.Item>
              <Menu.Item key="products"><Icon type="appstore" />商品</Menu.Item>
              <Menu.Item key="sales"><Icon type="solution" />销售单</Menu.Item>
              <Menu.Item key="purchase"><Icon type="inbox" />采购单</Menu.Item>
              <Menu.Item key="inventory"><Icon type="desktop" />库存查询</Menu.Item>
              <Menu.Item key="finance"><Icon type="pie-chart" />财务统计</Menu.Item>
            </Menu>
          </Sider>
          <Layout className="erp-main">
            <Content className="erp-content">
              {this.renderContent()}
            </Content>
          </Layout>
        </Layout>
        {this.renderSupplierModal()}
        {this.renderProductModal()}
        {this.renderSalesModal()}
        {this.renderPurchaseModal()}
      </Layout>
    );
  }
}

ReactDOM.render(<ErpDemo />, mountNode);
````

````css
#components-layout-demo-erp .erp-layout {
  min-height: 780px;
  background: #f0f2f5;
}

#components-layout-demo-erp .erp-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #001529;
  color: #fff;
  padding: 0 24px;
}

#components-layout-demo-erp .erp-logo {
  color: #fff;
  font-size: 18px;
  font-weight: 600;
}

#components-layout-demo-erp .erp-header-right {
  display: flex;
  align-items: center;
  color: rgba(255, 255, 255, 0.85);
}

#components-layout-demo-erp .erp-header-user {
  margin-left: 8px;
}

#components-layout-demo-erp .erp-sider {
  background: #fff;
}

#components-layout-demo-erp .erp-main {
  padding: 24px;
}

#components-layout-demo-erp .erp-content {
  background: transparent;
  min-height: 680px;
}

#components-layout-demo-erp .erp-card {
  background: #fff;
}

#components-layout-demo-erp .erp-section {
  margin-bottom: 16px;
}

#components-layout-demo-erp .erp-card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16px;
}

#components-layout-demo-erp .erp-card-title {
  margin: 0;
}

#components-layout-demo-erp .erp-card-subtitle {
  color: #8c8c8c;
  font-size: 12px;
  margin-top: 4px;
}

#components-layout-demo-erp .erp-toolbar {
  display: flex;
  align-items: center;
}

#components-layout-demo-erp .erp-toolbar > * + * {
  margin-left: 8px;
}

#components-layout-demo-erp .erp-detail-label {
  color: #8c8c8c;
  font-size: 12px;
  margin-bottom: 4px;
}

#components-layout-demo-erp .erp-detail .ant-row + .ant-row {
  margin-top: 16px;
}

#components-layout-demo-erp .erp-summary {
  margin-top: 8px;
}

#components-layout-demo-erp .erp-summary-item {
  background: #fafafa;
  padding: 16px;
  border-radius: 4px;
}

#components-layout-demo-erp .erp-summary-label {
  color: #8c8c8c;
  font-size: 12px;
}

#components-layout-demo-erp .erp-summary-value {
  font-size: 20px;
  font-weight: 600;
  margin-top: 4px;
}

#components-layout-demo-erp .erp-summary-value.income {
  color: #52c41a;
}

#components-layout-demo-erp .erp-summary-value.expense {
  color: #f5222d;
}

#components-layout-demo-erp .erp-ocr-actions {
  margin-top: 8px;
}

#components-layout-demo-erp .erp-ocr-actions .ant-btn + .ant-btn {
  margin-left: 8px;
}

#components-layout-demo-erp .erp-ocr-table {
  margin-top: 12px;
}
````
